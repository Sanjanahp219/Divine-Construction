import {
  AmbientLight,
  CubicBezierCurve3,
  CurvePath,
  DirectionalLight,
  Group,
  Mesh,
  MeshPhongMaterial,
  OrthographicCamera,
  Scene,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three'
import { strands } from './tube-paths'

const sceneWidth = 11.8
const sceneHeight = 10

export function mountTubeScene(canvas, parent, onContextLost) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
  const scene = new Scene()
  const camera = new OrthographicCamera(-sceneWidth / 2, sceneWidth / 2, sceneHeight / 2, -sceneHeight / 2, .1, 40)
  const group = new Group()
  camera.position.z = 16
  scene.add(new AmbientLight(0xffede0, 1.35), group)

  const key = new DirectionalLight(0xffe7cf, 2.6)
  key.position.set(-4, 7, 8)
  const rim = new DirectionalLight(0xd5ddff, 1.5)
  rim.position.set(6, -4, 3)
  scene.add(key, rim)

  strands().forEach(({ points, color, width }) => {
    const path = new CurvePath()
    for (let i = 0; i < points.length - 1; i += 3) {
      path.add(new CubicBezierCurve3(...points.slice(i, i + 4).map(([x, y, z]) => (
        new Vector3((x - .5) * sceneWidth, (.5 - y) * sceneHeight, z)
      ))))
    }
    const geometry = new TubeGeometry(path, 112, width * sceneHeight / 2, 9, false)
    const material = new MeshPhongMaterial({ color, emissive: 0x231510, shininess: 32, specular: 0x9f826b })
    group.add(new Mesh(geometry, material))
  })

  let frame = 0
  let visible = true
  let targetX = 0
  let targetY = 0
  let x = 0
  let y = 0

  function render() {
    frame = 0
    if (!visible) return
    x += (targetX - x) * .1
    y += (targetY - y) * .1
    group.position.set(x * .18, y * -.14, 0)
    group.rotation.set(y * .025, x * .029, x * -.014)
    renderer.render(scene, camera)
    if (Math.abs(targetX - x) + Math.abs(targetY - y) > .003) queue()
  }

  function queue() {
    if (visible && !frame) frame = window.requestAnimationFrame(render)
  }

  function resize() {
    const { clientWidth, clientHeight } = canvas.parentElement
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(clientWidth, clientHeight, false)
    queue()
  }

  function move(event) {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
    const bounds = parent.getBoundingClientRect()
    targetX = (event.clientX - bounds.left) / bounds.width * 2 - 1
    targetY = (event.clientY - bounds.top) / bounds.height * 2 - 1
    queue()
  }

  function reset() {
    targetX = 0
    targetY = 0
    queue()
  }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas.parentElement)
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) queue()
  })
  intersectionObserver.observe(parent)
  parent.addEventListener('pointermove', move)
  parent.addEventListener('pointerleave', reset)
  canvas.addEventListener('webglcontextlost', onContextLost)
  resize()

  return () => {
    window.cancelAnimationFrame(frame)
    resizeObserver.disconnect()
    intersectionObserver.disconnect()
    parent.removeEventListener('pointermove', move)
    parent.removeEventListener('pointerleave', reset)
    canvas.removeEventListener('webglcontextlost', onContextLost)
    for (const mesh of group.children) {
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
    renderer.dispose()
  }
}
