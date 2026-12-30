export type CanvasEffectType = 'tiltedRuneRing' | 'shockwave' | 'flare' | 'sparks'

export interface CanvasEffectRequest {
  type: CanvasEffectType
  delay?: number
}

interface Effect {
  type: CanvasEffectType
  start: number
  duration: number
  seed: number
}

export class CanvasEffectEngine {
  private effects: Effect[] = []

  play(requests: CanvasEffectRequest[], now = performance.now()) {
    requests.forEach(({ type, delay = 0 }, index) => {
      this.effects.push({
        type,
        start: now + delay,
        duration: type === 'tiltedRuneRing' ? 2500 : type === 'sparks' ? 1050 : 950,
        seed: index * 1.7 + Math.random() * 2,
      })
    })
  }

  clear() {
    this.effects = []
  }

  draw(ctx: CanvasRenderingContext2D, width: number, height: number, now: number) {
    const centerX = width / 2
    const centerY = height / 2 - 4
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'

    this.effects = this.effects.filter((effect) => {
      const elapsed = now - effect.start
      if (elapsed < 0) return true
      const progress = Math.min(1, elapsed / effect.duration)
      const fade = Math.sin(Math.PI * progress) * (1 - progress * 0.2)
      if (progress >= 1) return false

      if (effect.type === 'tiltedRuneRing') {
        const appear = Math.min(1, progress * 5)
        const radius = 92 + Math.sin(progress * Math.PI) * 22
        const rotation = elapsed * 0.00042
        this.drawRuneRing(ctx, centerX, centerY, radius, 0.34, rotation, fade * appear, '#ffe39a')
        this.drawRuneRing(ctx, centerX, centerY, radius * 1.22, 0.4, -rotation * 0.78 + 0.2, fade * appear * 0.62, '#f4a8d6')
      } else if (effect.type === 'shockwave') {
        const radius = 18 + progress * 185
        ctx.beginPath()
        ctx.ellipse(centerX, centerY, radius, radius * 0.37, -0.12, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(255,224,153,${fade * 0.8})`
        ctx.lineWidth = 2.2
        ctx.shadowBlur = 18
        ctx.shadowColor = '#ffd98a'
        ctx.stroke()
        ctx.shadowBlur = 0
      } else if (effect.type === 'flare') {
        const radius = 12 + progress * 105
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius)
        gradient.addColorStop(0, `rgba(255,250,225,${fade * 0.9})`)
        gradient.addColorStop(0.35, `rgba(255,210,137,${fade * 0.35})`)
        gradient.addColorStop(1, 'rgba(255,210,137,0)')
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
        ctx.fill()
      } else if (effect.type === 'sparks') {
        for (let i = 0; i < 26; i += 1) {
          const angle = (Math.PI * 2 * i) / 26 + effect.seed
          const distance = 24 + progress * (75 + (i % 5) * 15)
          const x = centerX + Math.cos(angle) * distance
          const y = centerY + Math.sin(angle) * distance * 0.43
          ctx.fillStyle = `rgba(255,235,185,${fade * (0.55 + (i % 3) * 0.15)})`
          ctx.beginPath()
          ctx.arc(x, y, 1.2 + (i % 3) * 0.55, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      return true
    })
    ctx.restore()
  }

  private drawRuneRing(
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
}
