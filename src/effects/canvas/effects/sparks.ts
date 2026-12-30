import type { CanvasEffectDefinition } from '../types'

export const sparksEffect: CanvasEffectDefinition = {
  duration: 1050,
  draw: ({ ctx, centerX, centerY, progress, fade, seed }) => {
    ctx.save()

    for (let i = 0; i < 26; i += 1) {
      const angle = (Math.PI * 2 * i) / 26 + seed
      const distance = 24 + progress * (75 + (i % 5) * 15)
      const x = centerX + Math.cos(angle) * distance
      const y = centerY + Math.sin(angle) * distance * 0.43

      ctx.fillStyle = `rgba(255,235,185,${fade * (0.55 + (i % 3) * 0.15)})`
      ctx.beginPath()
      ctx.arc(x, y, 1.2 + (i % 3) * 0.55, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.restore()
  },
}
