import { useEffect, useRef } from 'react'
import { CanvasEffectEngine, type CanvasEffectRequest } from './CanvasEffectEngine'
import { DEFAULT_OPENING_EFFECTS } from './presets'

interface CanvasEffectLayerProps {
  active: boolean
  layer: 'behind' | 'front'
  effects?: CanvasEffectRequest[]
}

export function CanvasEffectLayer({
  active,
  layer,
  effects = DEFAULT_OPENING_EFFECTS,
}: CanvasEffectLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<CanvasEffectEngine | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const engine = new CanvasEffectEngine()
    engineRef.current = engine
    let raf = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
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
    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(resize)
      : null
    observer?.observe(canvas)
    raf = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      observer?.disconnect()
      engine.clear()
      engineRef.current = null
    }
  }, [])

  useEffect(() => {
    if (active) {
      engineRef.current?.play(effects.filter((effect) => (effect.layer ?? 'front') === layer))
    } else {
      engineRef.current?.clear()
    }
  }, [active, effects, layer])

  return <canvas ref={canvasRef} className={`canvas-effect-layer canvas-effect-layer--${layer}`} aria-hidden="true" />
}
