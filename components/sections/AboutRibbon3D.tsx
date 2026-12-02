'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './About.module.css'

/** Geometry, lighting and camera are rendered live; no photograph or ribbon image. */
export default function AboutRibbon3D() {
  const hostRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let disposed = false
    let cleanup: (() => void) | undefined
    const observer = new IntersectionObserver(async entries => {
      if (!entries.some(entry => entry.isIntersecting) || cleanup || disposed) return
      observer.disconnect()
      try {
        const THREE = await import('three')
        const { RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js')
        if (disposed) return
        const canvas = document.createElement('canvas')
        const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
        if (!context) return
        const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true, powerPreference: 'low-power' })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
        renderer.setClearColor(0x000000, 0)
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = .85
        renderer.domElement.setAttribute('aria-hidden', 'true')
        host.appendChild(renderer.domElement)
        const scene = new THREE.Scene()
        const camera = new THREE.OrthographicCamera(-7, 7, 4, -4, .1, 100)
        camera.position.set(0, 0, 18)
        const pmrem = new THREE.PMREMGenerator(renderer)
        const room = new RoomEnvironment()
        const environment = pmrem.fromScene(room, .05)
        scene.environment = environment.texture
        room.dispose()
        pmrem.dispose()
        scene.add(new THREE.AmbientLight(0xb99ae8, 1.4))
        const key = new THREE.PointLight(0xf9ecff, 28, 30)
        key.position.set(-3, 4, 6); scene.add(key)
        const violet = new THREE.PointLight(0xa25bff, 32, 25)
        violet.position.set(4, -1, 3); scene.add(violet)
        const rim = new THREE.PointLight(0xffffff, 20, 25)
        rim.position.set(-4, -3, 2); scene.add(rim)

        // Perforations and lettering are drawn procedurally, never a scene screenshot.
        const textureCanvas = document.createElement('canvas')
        textureCanvas.width = Math.min(4096, renderer.capabilities.maxTextureSize); textureCanvas.height = 256
        const ctx = textureCanvas.getContext('2d')!
        ctx.scale(textureCanvas.width / 6144, textureCanvas.height / 384)
        const gradient = ctx.createLinearGradient(0, 0, 0, 384)
        gradient.addColorStop(0, '#f1c9ff'); gradient.addColorStop(.055, '#ae62e2')
        gradient.addColorStop(.22, '#552184'); gradient.addColorStop(.5, '#391264')
        gradient.addColorStop(.78, '#622c93'); gradient.addColorStop(.95, '#b66bec')
        gradient.addColorStop(1, '#f1cdff')
        ctx.fillStyle = gradient; ctx.fillRect(0, 0, 6144, 384)
        for (let x = 10; x < 6144; x += 78) {
          for (const y of [24, 315]) {
            ctx.clearRect(x, y, 42, 43)
            ctx.strokeStyle = '#d6a3f977'; ctx.lineWidth = 2
            ctx.strokeRect(x - 1, y - 1, 44, 45)
          }
        }
        ctx.fillStyle = '#fff7ff'; ctx.font = '600 100px Arial, sans-serif'
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
        // The wording occupies a front-facing portion of each separate curve.
        const texture = new THREE.CanvasTexture(textureCanvas)
        texture.colorSpace = THREE.SRGBColorSpace
        texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4)
        const material = new THREE.MeshPhysicalMaterial({
          map: texture, color: 0xe9ccff, metalness: .45, roughness: .34,
          clearcoat: .25, clearcoatRoughness: .25, side: THREE.DoubleSide,
          alphaTest: .45, envMapIntensity: .25,
        })
        const edgeMaterial = new THREE.LineBasicMaterial({ color: 0xd4a3ff, transparent: true, opacity: .75 })
        const group = new THREE.Group(); scene.add(group)
        let geometry: InstanceType<typeof THREE.BufferGeometry> | undefined
        let mobile = false
        const edges: InstanceType<typeof THREE.BufferGeometry>[] = []
        const portrait = window.matchMedia('(max-width: 1023px) and (orientation: portrait)')
        const build = () => {
          group.clear(); geometry?.dispose(); edges.splice(0).forEach(edge => edge.dispose())
          mobile = portrait.matches
          const points = mobile
            ? [[-.8,4.4,-1],[.9,3.4,-.3],[.8,2.3,.2],[-1.3,1.1,.3],[-1.6,.1,1],[0,-.05,1.5],[1.6,.05,1.2],[1.2,-1.3,0],[-.9,-2.4,-.4],[-.5,-3.4,-.8],[.4,-4,-1]]
            : [[-6,1.7,-.5],[-4,2,.1],[-2,1.2,1.1],[0,-.5,1.6],[2,-.8,1.2],[4,-.1,.1],[4.5,-1,-.9],[2,-2,-1],[-1,-2.1,-1.1],[-3,-1.4,-.8],[-1,-.5,-1.5],[5,.8,-2]]
          const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p as [number,number,number])))
          const segments = mobile ? 230 : 280
          const positions: number[] = [], uv: number[] = [], indices: number[] = []
          const left: InstanceType<typeof THREE.Vector3>[] = [], right: InstanceType<typeof THREE.Vector3>[] = []
          for (let i = 0; i <= segments; i++) {
            const t = i / segments, center = curve.getPoint(t), tangent = curve.getTangent(t)
            const across = new THREE.Vector3(0,0,1).cross(tangent).normalize()
            across.applyAxisAngle(tangent, Math.sin(t * Math.PI * 3) * (mobile ? .25 : .38))
            center.x *= mobile ? 1.4 : .88
            const half = mobile ? .58 : .55
            const a = center.clone().addScaledVector(across, -half)
            const b = center.clone().addScaledVector(across, half)
            left.push(a); right.push(b)
            positions.push(a.x,a.y,a.z,b.x,b.y,b.z)
            uv.push(t,0,t,1)
            if(i<segments) {const n=i*2; indices.push(n,n+2,n+1,n+1,n+2,n+3)}
          }
          const meshGeometry = new THREE.BufferGeometry()
          geometry = meshGeometry
          meshGeometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3))
          meshGeometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
          meshGeometry.setIndex(indices); meshGeometry.computeVertexNormals()
          group.add(new THREE.Mesh(meshGeometry,material))
          for(const side of [left,right]) {const edge=new THREE.BufferGeometry().setFromPoints(side); edges.push(edge);group.add(new THREE.Line(edge,edgeMaterial))}
          // Preserve the background, replacing only the central lettering on resize.
          ctx.fillStyle=gradient; ctx.fillRect(0,85,6144,214)
          ctx.fillStyle='#fff7ff';ctx.font='600 100px Arial, sans-serif'
          ctx.fillText('MEDRIX — ISSO É MARKETING',6144*(mobile?.495:.255),194,mobile?1650:1900)
          texture.needsUpdate=true
          const box=new THREE.Box3().setFromObject(group), center=box.getCenter(new THREE.Vector3())
          group.position.copy(center.multiplyScalar(-1))
          if (!mobile) group.position.y -= .25
          else group.position.x -= .2
        }
        build()
        let frame=0, visible=false, lost=false, last=0, elapsed=0
        const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
        const target={x:0,y:0}, current={x:0,y:0}
        const render=(now:number) => {
          frame=0
          if(disposed||lost||!visible||document.hidden) return
          if(now-last<32&&!reduced.matches) {frame=requestAnimationFrame(render); return}
          const delta=Math.min((now-last)/1000,.05);last=now
          if(!reduced.matches) elapsed+=delta
          current.x+=(target.x-current.x)*.07; current.y+=(target.y-current.y)*.07
          group.rotation.y=reduced.matches?0:Math.sin(elapsed*.35)*.07+current.x*.085
          group.rotation.x=reduced.matches?0:Math.sin(elapsed*.27)*.035+current.y*.04
          group.rotation.z=reduced.matches?0:Math.sin(elapsed*.3)*.012
          key.position.x=-3+Math.sin(elapsed*.45)*2
          violet.position.y=-1+Math.sin(elapsed*.3)*1.5
          renderer.render(scene,camera)
          if(!reduced.matches) frame=requestAnimationFrame(render)
        }
        const start=()=>{if(!frame&&visible&&!document.hidden&&!lost){last=performance.now();frame=requestAnimationFrame(render)}}
        const resize=()=>{
          const {width,height}=host.getBoundingClientRect(); if(!width||!height)return
          if(mobile!==portrait.matches)build()
          renderer.setSize(width,height)
          const aspect=width/height,baseWidth=mobile?4.8:13.3,baseHeight=mobile?9.6:5.7
          const viewHeight=Math.max(baseHeight,baseWidth/aspect)
          camera.left=-viewHeight*aspect/2;camera.right=viewHeight*aspect/2
          camera.top=viewHeight/2;camera.bottom=-viewHeight/2;camera.updateProjectionMatrix()
          start()
        }
        const resizer=new ResizeObserver(resize);resizer.observe(host)
        const visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;host.closest('section')?.setAttribute('data-scene-motion', visible ? 'active' : 'paused');if(visible)start();else{cancelAnimationFrame(frame);frame=0}},{rootMargin:'100px'})
        visibility.observe(host)
        const pointer=(event:PointerEvent)=>{if(event.pointerType!=='mouse'||reduced.matches)return;const b=host.getBoundingClientRect();target.x=(event.clientX-b.left)/b.width-.5;target.y=(event.clientY-b.top)/b.height-.5}
        const leave=()=>{target.x=0;target.y=0}
        const pageVisibility=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}else start()}
        const motionChange=()=>{cancelAnimationFrame(frame);frame=0;start()}
        const contextLost=(event:Event)=>{event.preventDefault();lost=true;cancelAnimationFrame(frame);frame=0;setReady(false)}
        const contextRestored=()=>{lost=false;setReady(true);start()}
        host.parentElement?.addEventListener('pointermove',pointer,{passive:true})
        host.parentElement?.addEventListener('pointerleave',leave)
        document.addEventListener('visibilitychange',pageVisibility)
        reduced.addEventListener('change',motionChange)
        renderer.domElement.addEventListener('webglcontextlost',contextLost)
        renderer.domElement.addEventListener('webglcontextrestored',contextRestored)
        resize();setReady(true)
        cleanup=()=>{
          cancelAnimationFrame(frame); resizer.disconnect();visibility.disconnect()
          host.parentElement?.removeEventListener('pointermove',pointer)
          host.parentElement?.removeEventListener('pointerleave',leave)
          document.removeEventListener('visibilitychange',pageVisibility);reduced.removeEventListener('change',motionChange)
          renderer.domElement.removeEventListener('webglcontextlost',contextLost)
          renderer.domElement.removeEventListener('webglcontextrestored',contextRestored)
          geometry?.dispose();edges.forEach(edge=>edge.dispose());material.dispose();edgeMaterial.dispose();texture.dispose();environment.dispose();renderer.dispose();renderer.domElement.remove()
        }
      } catch { if(!disposed)setReady(false) }
    },{rootMargin:'400px'})
    observer.observe(host)
    return()=>{disposed=true;observer.disconnect();cleanup?.()}
  },[])

  return <div ref={hostRef} className={styles.ribbon} data-live-ribbon data-renderer={ready?'webgl':'vector'} role="img" aria-label="Película tridimensional roxa em movimento: Medrix — Isso é marketing">
    <svg className={styles.vectorFallback} viewBox="0 0 1000 500" aria-hidden="true">
      <defs><linearGradient id="about-film-color" x2="0" y2="1"><stop stopColor="#e7b9ff"/><stop offset=".2" stopColor="#63318c"/><stop offset=".5" stopColor="#2c1048"/><stop offset=".8" stopColor="#7541a1"/><stop offset="1" stopColor="#d4a5f7"/></linearGradient><path id="about-film-line" d="M-20 115 C220 -40 260 390 560 285 S850 130 1010 240"/></defs>
      <path d="M170 330 C470 510 870 380 790 285" fill="none" stroke="#522b70" strokeWidth="65"/>
      <use href="#about-film-line" fill="none" stroke="url(#about-film-color)" strokeWidth="100"/>
      <use href="#about-film-line" fill="none" stroke="#c79ae1" strokeWidth="88" strokeDasharray="8 11"/>
      <use href="#about-film-line" fill="none" stroke="#54297b" strokeWidth="67"/>
      <text fill="#fff5ff" fontSize="25" fontFamily="Arial" letterSpacing="2"><textPath href="#about-film-line" startOffset="23%">MEDRIX — ISSO É MARKETING</textPath></text>
    </svg>
  </div>
}
