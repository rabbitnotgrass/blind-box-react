import type { CanvasEffectDefinition } from '../types'

export const flareEffect: CanvasEffectDefinition = {
  duration: 950,
  draw: ({ ctx, centerX, centerY, progress, fade }) => {
    const radius = 12 + progress * 105
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius)
    gradient.addColorStop(0, `rgba(255,250,225,${fade * 0.9})`)
    gradient.addColorStop(0.35, `rgba(255,210,137,${fade * 0.35})`)
    gradient.addColorStop(1, 'rgba(255,210,137,0)')

    ctx.save()
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  },
}
