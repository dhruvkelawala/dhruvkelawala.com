import fragment from './meadow.frag.glsl?raw'
import snapshot from './snapshot.json'

const vertex = `#version 300 es
void main(){
  vec2 point = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(point * 2. - 1., 0., 1.);
}`

function shader(gl: WebGL2RenderingContext, type: number, source: string) {
  const stage = gl.createShader(type)!
  gl.shaderSource(stage, source)
  gl.compileShader(stage)
  if (!gl.getShaderParameter(stage, gl.COMPILE_STATUS)) {
    const reason = gl.getShaderInfoLog(stage)
    gl.deleteShader(stage)
    throw new Error(reason || 'Shader compilation failed')
  }
  return stage
}

// Keep the original picture mounted underneath for startup, context loss,
// unsupported GPUs, and devices that can't sustain the animation.
export function animate(canvas: HTMLCanvasElement, image: HTMLImageElement, area: HTMLElement) {
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false, alpha: false })
  if (!gl) return
  const program = gl.createProgram()!
  const texture = gl.createTexture()
  let frame = 0
  let visible = false
  let stopped = false
  let last = 0
  let slow = 0
  let start = 0
  let x = -100, y = -100

  function stop() {
    stopped = true
    cancelAnimationFrame(frame)
    canvas.hidden = true
    gl!.deleteTexture(texture)
    gl!.deleteProgram(program)
  }

  try {
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const compiled = shader(gl, type, source)
      gl.attachShader(program, compiled)
      gl.deleteShader(compiled)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('WebGL link failed')
    gl.useProgram(program)
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  } catch {
    stop()
    return
  }

  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const time = uniform('time'), pointer = uniform('pointer'), scroll = uniform('scroll')
  const counts = Object.values(snapshot.commits)
  gl.uniform3fv(uniform('growth'), counts.map(n => Math.log1p(n) / Math.log1p(Math.max(...counts, 1))))

  const draw = (now: number) => {
    if (stopped || !visible || document.hidden) return
    frame = requestAnimationFrame(draw)
    if (now - last < 31) return
    if (last) slow = now - last > 90 ? slow + 1 : 0
    if (slow > 12) return stop()
    last = now
    start ||= now
    gl.uniform1f(time, (now - start) * .001)
    gl.uniform2f(pointer, x, y)
    gl.uniform1f(scroll, Math.min(1, window.scrollY / area.clientHeight))
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    canvas.hidden = false
  }
  const resume = () => {
    cancelAnimationFrame(frame)
    last = 0
    if (visible && !document.hidden && canvas.width) frame = requestAnimationFrame(draw)
  }
  const upload = () => {
    if (!image.naturalWidth || stopped) return
    canvas.width = image.naturalWidth
    canvas.height = image.naturalHeight
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(uniform('size'), canvas.width, canvas.height)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    resume()
  }
  const move = (e: PointerEvent) => {
    const bounds = canvas.getBoundingClientRect()
    x = (e.clientX - bounds.left) * canvas.width / bounds.width
    y = (e.clientY - bounds.top) * canvas.height / bounds.height
  }
  const leave = () => { x = y = -100 }
  canvas.hidden = true
  canvas.width = 0
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    resume()
  })
  observer.observe(area)
  if (image.complete) upload()
  image.addEventListener('load', upload)
  area.addEventListener('pointermove', move)
  area.addEventListener('pointerleave', leave)
  document.addEventListener('visibilitychange', resume)
  canvas.addEventListener('webglcontextlost', stop)
  return () => {
    stop()
    observer.disconnect()
    image.removeEventListener('load', upload)
    area.removeEventListener('pointermove', move)
    area.removeEventListener('pointerleave', leave)
    document.removeEventListener('visibilitychange', resume)
    canvas.removeEventListener('webglcontextlost', stop)
  }
}
