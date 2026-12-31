import { useState } from 'react'
import type { StarCard } from '../data/cards'
import { STAR_CARDS } from '../data/cards'
import { CollectionCardModal } from './card/CollectionCardModal'

interface CollectionPanelProps {
  cards: StarCard[]
  total: number
  onShowProbability: () => void
}

const rarityLabels: Record<StarCard['rarity'], string> = {
  SSS: 'SSS',
  SSR: 'SSR',
  SR: 'SR',
  R: 'R',
}

export function CollectionPanel({ cards, total, onShowProbability }: CollectionPanelProps) {
  const [previewCard, setPreviewCard] = useState<StarCard | null>(null)
  const collectedIds = new Set(cards.map((card) => card.id))
  const previewIsCollected = previewCard ? collectedIds.has(previewCard.id) : false

  return (
    <>
      <section className="collection-panel" id="collection-panel" aria-label="我的星愿图鉴">
        <div className="collection-heading">
          <span className="collection-count">已收集 {cards.length} / {total}</span>
          <button className="probability-link" type="button" onClick={onShowProbability}>
            升星与概率 <span aria-hidden="true">›</span>
          </button>
        </div>
        <div className="collection-list">
          {STAR_CARDS.map((card) => {
            const isCollected = collectedIds.has(card.id)
            const isHiddenCard = card.rarity === 'SSS'
            const isLockedHiddenCard = isHiddenCard && !isCollected

            return (
              <button
                className={`collection-thumb ${isCollected ? 'is-collected' : ''} ${isLockedHiddenCard ? 'hidden-thumb' : ''}`}
                key={card.id}
                type="button"
                title={isCollected ? card.name : isHiddenCard ? '隐藏款' : '未收集卡牌'}
                aria-label={isCollected ? `查看${card.name}卡牌` : isLockedHiddenCard ? '查看隐藏款剪影' : '查看未收集卡牌'}
                onClick={() => setPreviewCard(card)}
              >
                <img
                  src={card.image}
                  alt={isCollected ? card.name : isLockedHiddenCard ? '隐藏款剪影，尚未收集' : '未收集角色'}
                  loading="lazy"
                />
                <span className={`rarity-badge rarity-${card.rarity.toLowerCase()}`}>
                  {rarityLabels[card.rarity]}
                </span>
                {isLockedHiddenCard && <span className="hidden-label">隐藏</span>}
              </button>
            )
          })}
        </div>
      </section>
      {previewCard && (
        <CollectionCardModal
          card={previewCard}
          isCollected={previewIsCollected}
          onClose={() => setPreviewCard(null)}
        />
      )}
    </>
  )
}
