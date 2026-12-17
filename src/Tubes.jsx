import { useEffect, useRef } from 'react'
import { strands } from './tube-paths'

function paintStill(canvas, light) {
  const context = canvas.getContext('2d')
  if (!context) return
  const density = Math.min(window.devicePixelRatio, 1.5)
  const { clientWidth: width, clientHeight: height } = canvas.parentElement
  canvas.width = width * density
  canvas.height = height * density
  context.scale(density, density)
  context.lineCap = 'round'

  for (const strand of strands(light)) {
    const path = new window.Path2D()
    const points = strand.points.map(([x, y]) => [x * width, y * height])
    path.moveTo(...points[0])
    for (let index = 1; index < points.length; index += 3) {
      path.bezierCurveTo(...points[index], ...points[index + 1], ...points[index + 2])
    }
    const radius = strand.width * height
    const gradient = context.createLinearGradient(width * .55, height, width, height * .12)
    gradient.addColorStop(0, '#3b2e31')
    gradient.addColorStop(.32, strand.color)
    gradient.addColorStop(.66, '#c9a487')
    gradient.addColorStop(1, strand.color)
    context.lineWidth = radius + 1
    context.strokeStyle = '#1a1521'
    context.stroke(path)
    context.lineWidth = radius
    context.strokeStyle = gradient
    context.stroke(path)
    context.lineWidth = radius * .23
    context.strokeStyle = '#fbdcba58'
    context.stroke(path)
  }
}

export default function Tubes() {
  const layer = useRef(null)
  const still = useRef(null)
  const active = useRef(null)

  useEffect(() => {
    const element = layer.current
    const fallback = still.current
    const canvas = active.current
    const touch = window.matchMedia('(pointer: coarse)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let dispose
    let revision = 0
    let failed = false

    function paint() {
      paintStill(fallback, touch.matches)
    }

    function showStill() {
      element.dataset.mode = 'static'
      dispose?.()
      dispose = undefined
    }

    async function update() {
      const current = ++revision
      showStill()
      paint()
      if (touch.matches || reduced.matches || failed) return
      if (!canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })) {
        failed = true
        return
      }
      try {
        const { mountTubeScene } = await import('./tube-scene')
        if (current !== revision) return
        dispose = mountTubeScene(canvas, element.closest('.about'), (event) => {
          event.preventDefault()
          failed = true
          showStill()
        })
        element.dataset.mode = 'webgl'
      } catch {
        failed = true
        showStill()
      }
    }

    const observer = new ResizeObserver(paint)
    observer.observe(element)
    touch.addEventListener('change', update)
    reduced.addEventListener('change', update)
    update()

    return () => {
      revision++
      observer.disconnect()
      touch.removeEventListener('change', update)
      reduced.removeEventListener('change', update)
      showStill()
    }
  }, [])

  return (
    <div className="tube-layer" ref={layer} data-mode="static" aria-hidden="true">
      <canvas ref={still} data-static="" />
      <canvas ref={active} data-webgl="" />
    </div>
  )
}
