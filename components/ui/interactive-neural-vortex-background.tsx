'use client'

import { useEffect, useRef } from 'react'

/** Low-resolution rendering of the same field when a GPU context is unavailable. */
function startSoftwareField(canvas: HTMLCanvasElement, respectReducedMotion: boolean) {
  let ctx: CanvasRenderingContext2D | null = null
  try { ctx = canvas.getContext('2d', { alpha: true }) } catch { return }
  if (!ctx) return
  const context = ctx
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
  let visible = false
  let frame = 0
  let lastDraw = -Infinity
  let disposed = false
  const cosine = Math.cos(1), sine = Math.sin(1)
  let image: ImageData
  const resize = () => {
    const parent = canvas.parentElement
    const ratio = Math.max(.25, (parent?.clientWidth || innerWidth) / Math.max(1, parent?.clientHeight || innerHeight))
    // Roughly 16,000 software pixels; the browser smoothly scales the field.
    canvas.width = Math.max(40, Math.min(240, Math.round(Math.sqrt(16000 * ratio))))
    canvas.height = Math.max(24, Math.round(canvas.width / ratio))
    image = context.createImageData(canvas.width, canvas.height)
    lastDraw = -Infinity
  }
  const draw = (now: number) => {
    const w = canvas.width, h = canvas.height, ratio = w / h
    const scroll = window.pageYOffset / (2 * window.innerHeight)
    const mix = .32 + .16 * Math.sin(2 * scroll + 1.2)
    const red = .42 + .13 * mix + .20 * Math.sin(2 * scroll + 1.5)
    const green = .18 + .04 * mix
    const blue = .82 + .14 * mix + .55 * Math.sin(2 * scroll + 1.5)
    const time = now * .001
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const vx = (x + .5) / w, vy = 1 - (y + .5) / h
      let ux = .5 * vx * ratio, uy = .5 * vy
      const distance = Math.min(1, Math.hypot((vx - .5) * ratio, vy - .5))
      const pointer = .5 * (1 - distance) ** 2
      let ax = 0, ay = 0, rx = 0, ry = 0, scale = 8
      for (let j = 0; j < 15; j++) {
        // GLSL column-major mat2(cos,sin,-sin,cos).
        const nextUx = cosine * ux - sine * uy
        uy = sine * ux + cosine * uy; ux = nextUx
        const nextAx = cosine * ax - sine * ay
        ay = sine * ax + cosine * ay; ax = nextAx
        const lx = ux * scale + j + ax - time, ly = uy * scale + j + ay - time
        ax += Math.sin(lx) + 2.4 * pointer; ay += Math.sin(ly) + 2.4 * pointer
        rx += (.5 + .5 * Math.cos(lx)) / scale; ry += (.5 + .5 * Math.cos(ly)) / scale
        scale *= 1.2
      }
      let noise = 1.2 * (rx + ry) ** 3
      noise += noise ** 10
      noise = Math.max(0, noise - .5) * (1 - Math.hypot(vx - .5, vy - .5))
      const i = (y * w + x) * 4
      image.data[i] = Math.min(255, red * noise * 255)
      image.data[i + 1] = Math.min(255, green * noise * 255)
      image.data[i + 2] = Math.min(255, blue * noise * 255)
      image.data[i + 3] = Math.min(255, noise * .85 * 255)
    }
    context.putImageData(image, 0, 0)
    canvas.dataset.frame = String(now)
  }
  const running = () => visible && !document.hidden && !(respectReducedMotion && preference.matches)
  const tick = (now: number) => {
    frame = 0
    if (disposed || !running()) return
    if (now - lastDraw >= 1000 / 12) { draw(now); lastDraw = now }
    frame = requestAnimationFrame(tick)
  }
  const update = () => {
    cancelAnimationFrame(frame); frame = 0
    canvas.dataset.rendering = running() ? 'active' : 'paused'
    if (running()) frame = requestAnimationFrame(tick)
    else if (visible && !document.hidden) draw(performance.now())
  }
  const onResize = () => { resize(); update() }
  resize()
  canvas.dataset.renderer = 'software'
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() })
  observer.observe(canvas)
  window.addEventListener('resize', onResize)
  document.addEventListener('visibilitychange', update)
  preference.addEventListener('change', update)
  return () => {
    disposed = true; observer.disconnect(); cancelAnimationFrame(frame)
    window.removeEventListener('resize', onResize)
    document.removeEventListener('visibilitychange', update)
    preference.removeEventListener('change', update)
  }
}

const InteractiveNeuralVortex = ({ pixelRatioLimit = 1.25, respectReducedMotion = true }: { pixelRatioLimit?: number; respectReducedMotion?: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: 0, y: 0, tX: 0, tY: 0 })
  const animationRef = useRef<number>(0)

  useEffect(() => {
    const canvasEl = canvasRef.current
    if (!canvasEl) return

    let gl: WebGLRenderingContext | null = null
    try {
      gl = (canvasEl.getContext('webgl') || canvasEl.getContext('experimental-webgl')) as WebGLRenderingContext | null
    } catch {
      // Keep the static CSS light field when GPU contexts are unavailable.
    }
    if (!gl) return startSoftwareField(canvasEl, respectReducedMotion)

    const vsSource = `
      precision mediump float;
      attribute vec2 a_position;
      varying vec2 vUv;
      void main() {
        vUv = .5 * (a_position + 1.);
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `

    const fsSource = `
      precision mediump float;
      varying vec2 vUv;
      uniform float u_time;
      uniform float u_ratio;
      uniform vec2 u_pointer_position;
      uniform float u_scroll_progress;

      vec2 rotate(vec2 uv, float th) {
        return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
      }

      float neuro_shape(vec2 uv, float t, float p) {
        vec2 sine_acc = vec2(0.);
        vec2 res = vec2(0.);
        float scale = 8.;
        for (int j = 0; j < 15; j++) {
          uv = rotate(uv, 1.);
          sine_acc = rotate(sine_acc, 1.);
          vec2 layer = uv * scale + float(j) + sine_acc - t;
          sine_acc += sin(layer) + 2.4 * p;
          res += (.5 + .5 * cos(layer)) / scale;
          scale *= (1.2);
        }
        return res.x + res.y;
      }

      void main() {
        vec2 uv = .5 * vUv;
        uv.x *= u_ratio;
        vec2 pointer = vUv - u_pointer_position;
        pointer.x *= u_ratio;
        float p = clamp(length(pointer), 0., 1.);
        p = .5 * pow(1. - p, 2.);
        float t = .001 * u_time;
        vec3 color = vec3(0.);
        float noise = neuro_shape(uv, t, p);
        noise = 1.2 * pow(noise, 3.);
        noise += pow(noise, 10.);
        noise = max(.0, noise - .5);
        noise *= (1. - length(vUv - .5));
        color = vec3(0.42, 0.18, 0.82);
        color = mix(color, vec3(0.55, 0.22, 0.96), 0.32 + 0.16 * sin(2.0 * u_scroll_progress + 1.2));
        color += vec3(0.20, 0.0, 0.55) * sin(2.0 * u_scroll_progress + 1.5);
        color = color * noise;
        gl_FragColor = vec4(color, noise * 0.85);
      }
    `

    const compileShader = (
      gl: WebGLRenderingContext,
      source: string,
      type: number
    ): WebGLShader | null => {
      const shader = gl.createShader(type)
      if (!shader) return null
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader)
        return null
      }
      return shader
    }

    const vertexShader = compileShader(gl, vsSource, gl.VERTEX_SHADER)
    const fragmentShader = compileShader(gl, fsSource, gl.FRAGMENT_SHADER)
    if (!vertexShader || !fragmentShader) return

    const program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vertexShader)
    gl.attachShader(program, fragmentShader)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)

    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])
    const vertexBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer)
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW)

    const positionLocation = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(positionLocation)
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(program, 'u_time')
    const uRatio = gl.getUniformLocation(program, 'u_ratio')
    const uPointerPosition = gl.getUniformLocation(program, 'u_pointer_position')
    const uScrollProgress = gl.getUniformLocation(program, 'u_scroll_progress')

    const parent = canvasEl.parentElement

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio, pixelRatioLimit)
      const w = parent ? parent.clientWidth : window.innerWidth
      const h = parent ? parent.clientHeight : window.innerHeight
      const scale = Math.min(dpr, Math.sqrt(1400000 / Math.max(1, w * h)))
      canvasEl.width = Math.max(1, Math.round(w * scale))
      canvasEl.height = Math.max(1, Math.round(h * scale))
      gl.viewport(0, 0, canvasEl.width, canvasEl.height)
      gl.uniform1f(uRatio, canvasEl.width / canvasEl.height)
    }

    canvasEl.dataset.renderer = 'webgl'
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const render = () => {
      animationRef.current = 0
      if (!visible || document.hidden || (respectReducedMotion && preference.matches)) return
      pointer.current.x += (pointer.current.tX - pointer.current.x) * 0.2
      pointer.current.y += (pointer.current.tY - pointer.current.y) * 0.2

      gl.uniform1f(uTime, performance.now())
      gl.uniform2f(
        uPointerPosition,
        pointer.current.x / window.innerWidth,
        1 - pointer.current.y / window.innerHeight
      )
      gl.uniform1f(uScrollProgress, window.pageYOffset / (2 * window.innerHeight))
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      canvasEl.dataset.frame = String(performance.now())
      animationRef.current = requestAnimationFrame(render)
    }

    const startRender = () => {
      if (!animationRef.current && visible && !document.hidden && !(respectReducedMotion && preference.matches)) animationRef.current = requestAnimationFrame(render)
    }
    const stopRender = () => {
      cancelAnimationFrame(animationRef.current)
      animationRef.current = 0
    }

    const updateActivity = () => {
      const active = visible && !document.hidden && !(respectReducedMotion && preference.matches)
      canvasEl.dataset.rendering = active ? 'active' : 'paused'
      active ? startRender() : stopRender()
    }
    const observer = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting; updateActivity() },
      { threshold: 0 }
    )
    observer.observe(canvasEl)
    document.addEventListener('visibilitychange', updateActivity)
    preference.addEventListener('change', updateActivity)

    const handlePointerMove = (e: PointerEvent) => {
      pointer.current.tX = e.clientX
      pointer.current.tY = e.clientY
    }
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        pointer.current.tX = e.touches[0].clientX
        pointer.current.tY = e.touches[0].clientY
      }
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('touchmove', handleTouchMove, { passive: true })

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', updateActivity)
      preference.removeEventListener('change', updateActivity)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('touchmove', handleTouchMove)
      cancelAnimationFrame(animationRef.current)
      gl.deleteBuffer(vertexBuffer)
      gl.deleteProgram(program)
      gl.deleteShader(vertexShader)
      gl.deleteShader(fragmentShader)
    }
  }, [pixelRatioLimit, respectReducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.9, background: 'radial-gradient(ellipse at 50% 65%, #6735a022, transparent 70%)' }}
    />
  )
}

export default InteractiveNeuralVortex
