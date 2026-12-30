import type { CanvasEffectRequest } from './types'

// 开卡动画的默认效果编排：只在这里调整效果种类和播放延迟。
export const DEFAULT_OPENING_EFFECTS: CanvasEffectRequest[] = [
  { type: 'tiltedRuneRing', delay: 0, layer: 'behind' },
  { type: 'shockwave', delay: 280, layer: 'behind' },
  { type: 'flare', delay: 760, layer: 'front' },
  { type: 'sparks', delay: 820, layer: 'front' },
  { type: 'starBurst', delay: 900, layer: 'front' },
]
