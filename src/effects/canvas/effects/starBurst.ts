import type { CanvasEffectDefinition } from '../types'

export const starBurstEffect: CanvasEffectDefinition = {
  duration: 1200,
  draw: ({ ctx, centerX, centerY, progress, fade, seed }) => {
    const count = 32

    ctx.save()
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + seed
      const distance = 15 + progress * (135 + (i % 4) * 15)
      const x = centerX + Math.cos(angle) * distance
      const y = centerY + Math.sin(angle) * distance * 0.65
      const size = (2.5 + (i % 3)) * (1 - progress * 0.5)

      ctx.globalAlpha = fade
      const color = i % 2 === 0 ? '#fff2bd' : '#9ceaff'
      ctx.fillStyle = color
      ctx.shadowBlur = 12
      ctx.shadowColor = color
      ctx.beginPath()
      ctx.arc(x, y, size, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
  },
}
