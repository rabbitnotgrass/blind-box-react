import type { CanvasEffectDefinition } from '../types'

export const shockwaveEffect: CanvasEffectDefinition = {
  duration: 950,
  draw: ({ ctx, centerX, centerY, progress, fade }) => {
    const radius = 18 + progress * 185

    ctx.save()
    ctx.beginPath()
    ctx.ellipse(centerX, centerY, radius, radius * 0.37, -0.12, 0, Math.PI * 2)
    ctx.strokeStyle = `rgba(255,224,153,${fade * 0.8})`
    ctx.lineWidth = 2.2
    ctx.shadowBlur = 18
    ctx.shadowColor = '#ffd98a'
    ctx.stroke()
    ctx.restore()
  },
}
