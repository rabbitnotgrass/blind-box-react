import { useMemo, useState, type CSSProperties, type PointerEvent } from 'react'
import exampleFrame from '../assets/frames/example.png'
import type { CardEngineConfig, CardImageLayer, CardRendererProps } from './types'
import './card-engine.css'

interface PointerState {
  x: number
  y: number
  active: boolean
}

function layerStyle(layer: CardImageLayer, pointer: PointerState, interactive: boolean): CSSProperties {
  const parallax = layer.effects?.find((effect) => effect.type === 'parallax')
  const glow = layer.effects?.find((effect) => effect.type === 'glow')
  const intensity = parallax?.type === 'parallax' ? (parallax.intensity ?? 0.35) : 0
  const x = interactive && pointer.active ? pointer.x * intensity * 13 : 0
  const y = interactive && pointer.active ? pointer.y * intensity * 13 : 0
  const glowIntensity = glow?.type === 'glow' ? (glow.intensity ?? 0.35) : 0
  const glowColor = glow?.type === 'glow' ? (glow.color ?? '#b9eaff') : '#b9eaff'

  return {
    zIndex: layer.zIndex,
    opacity: layer.opacity ?? 1,
    transform: `translate3d(${x}px, ${y}px, 0)`,
    filter: glowIntensity > 0 ? `drop-shadow(0 0 ${Math.round(glowIntensity * 22)}px ${glowColor})` : undefined,
  }
}

export function CardRenderer({
  config,
  interactive = true,
  autoPlay = true,
  quality = 'high',
  className = '',
  ariaLabel = '动态收藏卡片',
}: CardRendererProps) {
  const [pointer, setPointer] = useState<PointerState>({ x: 0, y: 0, active: false })
  const sortedLayers = useMemo(
    () => [...config.layers].filter((layer) => layer.visible !== false).sort((a, b) => a.zIndex - b.zIndex),
    [config.layers],
  )
  const foil = config.effects?.find((effect) => effect.type === 'holographic' && effect.enabled !== false)

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactive) return
    const rect = event.currentTarget.getBoundingClientRect()
    setPointer({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
      active: true,
    })
  }

  const handlePointerLeave = () => setPointer({ x: 0, y: 0, active: false })

  const rootStyle = {
    '--card-ratio': config.aspectRatio ?? '5 / 7',
    '--card-rotate-x': interactive && pointer.active ? `${-pointer.y * 7}deg` : '0deg',
    '--card-rotate-y': interactive && pointer.active ? `${pointer.x * 9}deg` : '0deg',
  } as CSSProperties

  return (
    <div
      className={`card-engine ${interactive ? 'card-engine--interactive' : ''} ${autoPlay ? 'card-engine--autoplay' : ''} card-engine--${quality} ${className}`}
      style={rootStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      role="img"
      aria-label={ariaLabel}
    >
      <div className="card-engine__plane">
        {sortedLayers.map((layer) => (
          <div className="card-engine__layer" key={layer.id} style={layerStyle(layer, pointer, interactive)}>
            <img
              src={layer.src}
              alt={layer.alt ?? ''}
              draggable={false}
              style={{ objectFit: layer.fit ?? 'cover' }}
            />
          </div>
        ))}
        {foil && <div className="card-engine__foil" style={{ opacity: foil.opacity ?? 0.42 }} aria-hidden="true" />}
        <div className="card-engine__edge" aria-hidden="true" />
      </div>
    </div>
  )
}

export function createSingleImageCardConfig(id: string, src: string, rarity: string): CardEngineConfig {
  const isSpecial = rarity === 'SSS' || rarity === 'SSR'
  return {
    id,
    aspectRatio: '288 / 406',
    layers: [
      {
        id: 'artwork',
        name: '卡片主体',
        type: 'image',
        src,
        alt: id,
        zIndex: 1,
        effects: [{ type: 'parallax', intensity: 0.45 }, ...(isSpecial ? [{ type: 'glow' as const, intensity: 0.28, color: '#bdeaff' }] : [])],
      },
      {
        id: 'card-frame',
        name: '金色装饰边框',
        type: 'image',
        src: exampleFrame,
        zIndex: 10,
        fit: 'fill',
        effects: [{ type: 'glow', intensity: 0.2, color: '#f6cf75' }],
      },
    ],
    effects: isSpecial ? [{ id: 'foil', type: 'holographic', enabled: true, opacity: rarity === 'SSS' ? 0.42 : 0.2 }] : [],
  }
}
