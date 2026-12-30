import { useEffect, useRef } from 'react'
import { CanvasEffectEngine, type CanvasEffectRequest } from './CanvasEffectEngine'

interface CanvasEffectLayerProps {
  active: boolean
  effects?: CanvasEffectRequest[]
}

const DEFAULT_EFFECTS: CanvasEffectRequest[] = [
  { type: 'tiltedRuneRing', delay: 0 },
  { type: 'shockwave', delay: 280 },
  { type: 'flare', delay: 760 },
  { type: 'sparks', delay: 820 },
]

export function CanvasEffectLayer({ active, effects = DEFAULT_EFFECTS }: CanvasEffectLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<CanvasEffectEngine | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const engine = new CanvasEffectEngine()
    engineRef.current = engine
    let frame = 0
    let raf = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const render = (now: number) => {
      const rect = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, rect.width, rect.height)
      engine.draw(ctx, rect.width, rect.height, now)
      raf = window.requestAnimationFrame(render)
    }

    resize()
    window.addEventListener('resize', resize)
    raf = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      engine.clear()
      engineRef.current = null
    }
  }, [])

  useEffect(() => {
    if (active) engineRef.current?.play(effects)
    else engineRef.current?.clear()
  }, [active, effects])

  return <canvas ref={canvasRef} className="canvas-effect-layer" aria-hidden="true" />
}
