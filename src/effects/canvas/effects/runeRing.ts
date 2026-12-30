import type { CanvasEffectDefinition } from '../types'

export const runeRingEffect: CanvasEffectDefinition = {
  duration: 2500,
  draw: ({ ctx, centerX, centerY, progress, fade, elapsed }) => {
    const appear = Math.min(1, progress * 5)
    const radius = 92 + Math.sin(progress * Math.PI) * 22
    const rotation = elapsed * 0.00042

    drawRuneRing(ctx, centerX, centerY, radius, 0.34, rotation, fade * appear, '#ffe39a')
    drawRuneRing(ctx, centerX, centerY, radius * 1.22, 0.4, -rotation * 0.78 + 0.2, fade * appear * 0.62, '#f4a8d6')
  },
}

function drawRuneRing(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  tilt: number,
  rotation: number,
  alpha: number,
  color: string,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.scale(1, tilt)
  ctx.shadowBlur = 17
  ctx.shadowColor = color
  ctx.strokeStyle = color
  ctx.globalAlpha = alpha
  ctx.lineWidth = 2.2

  ctx.beginPath()
  ctx.arc(0, 0, radius, 0, Math.PI * 2)
  ctx.stroke()

  ctx.shadowBlur = 5
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.arc(0, 0, radius * 0.88, 0, Math.PI * 2)
  ctx.stroke()

  for (let i = 0; i < 24; i += 1) {
    const angle = (Math.PI * 2 * i) / 24
    const inner = radius * (i % 3 === 0 ? 0.76 : 0.83)
    const outer = radius * (i % 3 === 0 ? 1.04 : 0.96)

    ctx.beginPath()
    ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner)
    ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer)
    ctx.stroke()

    if (i % 3 === 0) {
      ctx.beginPath()
      ctx.arc(Math.cos(angle) * radius * 0.91, Math.sin(angle) * radius * 0.91, 2.1, 0, Math.PI * 2)
      ctx.fillStyle = '#fff4cf'
      ctx.fill()
    }
  }

  ctx.restore()
}
