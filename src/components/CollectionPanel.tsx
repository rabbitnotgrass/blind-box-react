import type { StarCard } from '../data/cards'
import { CARD_BACK_IMAGE, STAR_CARDS } from '../data/cards'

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
  const collectedIds = new Set(cards.map((card) => card.id))

  return (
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

          return (
            <div
              className={`collection-thumb ${isCollected ? 'is-collected' : ''} ${isHiddenCard && !isCollected ? 'hidden-thumb' : ''}`}
              key={card.id}
              title={isCollected ? card.name : isHiddenCard ? '隐藏款' : card.name}
            >
              <img
                src={isHiddenCard && !isCollected ? CARD_BACK_IMAGE : card.image}
                alt={isCollected ? card.name : isHiddenCard ? '隐藏款，尚未收集' : '未收集角色'}
                loading="lazy"
              />
              <span className={`rarity-badge rarity-${card.rarity.toLowerCase()}`}>
                {rarityLabels[card.rarity]}
              </span>
              {isHiddenCard && !isCollected && <span className="hidden-label">隐藏</span>}
            </div>
          )
        })}
      </div>
    </section>
  )
}
