import type { CanvasEffectDefinition, CanvasEffectType } from '../types'
import { flareEffect } from './flare'
import { runeRingEffect } from './runeRing'
import { shockwaveEffect } from './shockwave'
import { sparksEffect } from './sparks'
import { starBurstEffect } from './starBurst'

export const canvasEffects: Record<CanvasEffectType, CanvasEffectDefinition> = {
  tiltedRuneRing: runeRingEffect,
  shockwave: shockwaveEffect,
  flare: flareEffect,
  sparks: sparksEffect,
  starBurst: starBurstEffect,
}
