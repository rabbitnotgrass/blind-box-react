import { canvasEffects } from './effects'
import type { CanvasEffectRequest, CanvasEffectType } from './types'

export type { CanvasEffectRequest, CanvasEffectType } from './types'

interface ActiveEffect {
  type: CanvasEffectType
  start: number
  duration: number
  seed: number
}

/**
 * Canvas 光效调度器。
 * 新增效果只需要在 effects/ 中实现并注册，不需要修改这里的绘制流程。
 */
export class CanvasEffectEngine {
  private effects: ActiveEffect[] = []

  play(requests: CanvasEffectRequest[], now = performance.now()) {
    requests.forEach(({ type, delay = 0 }, index) => {
      const definition = canvasEffects[type]
      if (!definition) return

      this.effects.push({
        type,
        start: now + Math.max(0, delay),
        duration: definition.duration,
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
      if (progress >= 1) return false

      const fade = Math.sin(Math.PI * progress) * (1 - progress * 0.2)
      canvasEffects[effect.type].draw({
        ctx,
        centerX,
        centerY,
        progress,
        fade,
        elapsed,
        seed: effect.seed,
      })

      return true
    })

    ctx.restore()
  }
}
