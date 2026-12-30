export type CanvasEffectType =
  | 'tiltedRuneRing'
  | 'shockwave'
  | 'flare'
  | 'sparks'
  | 'starBurst'

export interface CanvasEffectRequest {
  type: CanvasEffectType
  delay?: number
  layer?: 'behind' | 'front'
}

export interface CanvasEffectFrame {
  ctx: CanvasRenderingContext2D
  centerX: number
  centerY: number
  progress: number
  fade: number
  elapsed: number
  seed: number
}

export interface CanvasEffectDefinition {
  duration: number
  draw: (frame: CanvasEffectFrame) => void
}
