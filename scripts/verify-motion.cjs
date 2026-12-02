// Exercise actual transpiled effects with controlled viewport, GPU and RAF fixtures.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const ts = require('typescript')
function fixture(file, refs, props = {}, reduced = false, extra = {}) {
 const effects=[], frames=new Map(), listeners={}, mediaListeners={}; let id=0, observer
 const media={matches:reduced,addEventListener:(n,cb)=>mediaListeners[n]=cb,removeEventListener:n=>delete mediaListeners[n]}
 const doc={hidden:false,addEventListener:(n,cb)=>listeners[n]=cb,removeEventListener:n=>delete listeners[n]}
 const win={innerWidth:3440,innerHeight:1440,devicePixelRatio:3,pageYOffset:0,matchMedia:()=>media,addEventListener(){},removeEventListener(){}}
 class IO {constructor(cb){this.cb=cb;observer=this}observe(){}disconnect(){this.disconnected=true}}
 win.IntersectionObserver=IO
 let refIndex=0
 const react={useEffect:cb=>effects.push(cb),useRef:value=>({current:value===null?refs[refIndex++]:value})}
 const settings = new Map()
 win.localStorage = {
   getItem: key => settings.get(key) ?? null,
   setItem: (key, value) => settings.set(key, value),
 }
 react.useSyncExternalStore = (_subscribe, getSnapshot) => getSnapshot()
 const motionModule = {exports:{}}
 const motionSource = ts.transpileModule(fs.readFileSync('lib/site-motion.ts','utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText
 vm.runInNewContext(motionSource, {exports:motionModule.exports, module:motionModule, window:win, require:()=>react})
 const mod={exports:{}}
 const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS}}).outputText
 vm.runInNewContext(code,{exports:mod.exports,module:mod,require:n=>n==='react'?react:n==='react/jsx-runtime'?{jsx:(type,props)=>({type,props}),jsxs:(type,props)=>({type,props})}:n.endsWith('.css')?{default:{reveal:'reveal'}}:n==='@/lib/site-motion'?motionModule.exports:extra[n]??{},window:win,document:doc,IntersectionObserver:IO,performance:{now:()=>100},requestAnimationFrame:cb=>{frames.set(++id,cb);return id},cancelAnimationFrame:n=>frames.delete(n),Float32Array})
 const Component=mod.exports.default||mod.exports.GLSLHills
 Component(props);const cleanup=effects.map(cb=>cb()).filter(Boolean)
 return {frames,media,doc,motion:motionModule.exports,settings,enter:v=>observer.cb([{isIntersecting:v}]),visibility:()=>listeners.visibilitychange(),preference:()=>mediaListeners.change(),cleanup:()=>cleanup.forEach(cb=>cb()),frame:()=>{const [key,cb]=frames.entries().next().value;frames.delete(key);cb(200)}}
}
function gpu(reduced=false,props={}) {
 let draws=0,buffers=0
 const gl=new Proxy({getShaderParameter:()=>true,getProgramParameter:()=>true,createShader:()=>({}),createProgram:()=>({}),createBuffer:()=>({}),getAttribLocation:()=>0,getUniformLocation:()=>({}),drawArrays:()=>draws++,deleteBuffer:()=>buffers++},{get:(t,k)=>k in t?t[k]:()=>{}})
 const canvas={parentElement:{clientWidth:3440,clientHeight:1440},getContext:()=>gl,dataset:{}}
 const f=fixture('components/ui/interactive-neural-vortex-background.tsx',[canvas],props,reduced)
 assert.equal(f.frames.size,0,'GPU must not run before viewport entry')
 f.enter(true)
 assert.equal(f.frames.size,reduced&&props.respectReducedMotion!==false?0:1)
 if(f.frames.size){f.frame();assert.equal(draws,1)}
 assert.ok(canvas.width*canvas.height<1405000,'GPU pixel budget')
 f.doc.hidden=true;f.visibility();assert.equal(f.frames.size,0,'hidden tab pauses GPU')
 f.doc.hidden=false;f.visibility()
 f.enter(false);assert.equal(f.frames.size,0,'offscreen GPU pauses')
 f.cleanup();assert.equal(f.frames.size,0);assert.equal(buffers,1,'GPU buffer released')
}
gpu();gpu(true);gpu(true,{respectReducedMotion:false})
const noGpu={getContext(){throw new Error('GPU unavailable')}}
fixture('components/ui/interactive-neural-vortex-background.tsx',[noGpu]).cleanup()
const el={dataset:{}}
const reveal=fixture('components/ui/Reveal.tsx',[el]);assert.equal(el.dataset.revealed,undefined)
reveal.enter(true);assert.equal(el.dataset.revealed,'true');reveal.cleanup()
assert.ok(!fs.readFileSync('components/ui/Reveal.module.css','utf8').includes('opacity:0'),'reveal must not depend on an invisible initial state')
const constantsModule={exports:{}}
vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/constants.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,{module:constantsModule,exports:constantsModule.exports})
const track={scrollWidth:4500,style:{},dataset:{},closest:()=>({}),addEventListener(){},removeEventListener(){}}
const service=fixture('components/sections/Services.tsx',[track],{},false,{'next/image':()=>null,'@/lib/constants':constantsModule.exports})
assert.equal(service.frames.size,0);service.enter(true);assert.equal(service.frames.size,1);service.frame()
service.doc.hidden=true;service.visibility();assert.equal(service.frames.size,0)
service.doc.hidden=false;service.visibility();assert.equal(service.frames.size,1)
service.media.matches=true;service.preference();assert.equal(service.frames.size,0)
// A browser reporting reduced motion must start again on explicit opt-in.
service.motion.setMotionEnabled(true)
assert.equal(service.frames.size,1)
assert.equal(track.dataset.autoMotion,'active')
assert.equal(service.settings.get('medrix:motion'),'on')
service.motion.setMotionEnabled(false)
assert.equal(service.frames.size,0)
service.enter(false);service.cleanup();assert.equal(service.frames.size,0)
let softwareDraws=0
const softwareContext={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:()=>softwareDraws++}
const softwareCanvas={parentElement:{clientWidth:960,clientHeight:540},dataset:{},getContext:type=>type==='2d'?softwareContext:null}
const software=fixture('components/ui/interactive-neural-vortex-background.tsx',[softwareCanvas])
assert.equal(softwareCanvas.dataset.renderer,'software')
assert.equal(software.frames.size,0);software.enter(true);software.frame();assert.equal(softwareDraws,1)
assert.ok(softwareCanvas.width*softwareCanvas.height<18000)
software.doc.hidden=true;software.visibility();assert.equal(software.frames.size,0)
software.doc.hidden=false;software.visibility();assert.equal(software.frames.size,1)
software.media.matches=true;software.preference();assert.equal(software.frames.size,0)
software.motion.setMotionEnabled(true);assert.equal(software.frames.size,1)
software.enter(false);assert.equal(software.frames.size,0);software.cleanup()
console.log('PASS: software fallback renders actual field, respects visibility and pixel budget')
console.log('PASS: GPU viewport/visibility/reduced-motion/manual override/pixel cap/cleanup/fallback; safe reveal; services viewport/visibility/reduced-motion')

const hillsRoot = {dataset:{}}
const hills = fixture('components/ui/glsl-hills.tsx',[{getContext:()=>null}, hillsRoot],{},true)
hills.enter(true)
assert.equal(hillsRoot.dataset.renderer, 'light')
assert.equal(hillsRoot.dataset.rendering, 'paused')
hills.motion.setMotionEnabled(true)
assert.equal(hillsRoot.dataset.rendering, 'active')
hills.enter(false)
assert.equal(hillsRoot.dataset.rendering, 'paused')
hills.cleanup()
console.log('PASS: site preference resumes motion under OS reduction and pauses hero fallback offscreen')
