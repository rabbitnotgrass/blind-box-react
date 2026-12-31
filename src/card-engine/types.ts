export type CardLayerEffect =
  | { type: 'parallax'; intensity?: number }
  | { type: 'glow'; intensity?: number; color?: string }

export interface CardImageLayer {
  id: string
  name?: string
  type: 'image'
  src: string
  alt?: string
  zIndex: number
  visible?: boolean
  opacity?: number
  fit?: 'cover' | 'contain' | 'fill'
  effects?: CardLayerEffect[]
}

export interface CardGlobalEffect {
  id: string
  type: 'holographic'
  enabled?: boolean
  opacity?: number
}

export interface CardEngineConfig {
  id: string
  aspectRatio?: string
  layers: CardImageLayer[]
  effects?: CardGlobalEffect[]
}

export interface CardRendererProps {
  config: CardEngineConfig
  interactive?: boolean
  autoPlay?: boolean
  quality?: 'low' | 'high'
  className?: string
  ariaLabel?: string
}
