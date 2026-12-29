import type { StarCard } from '../data/cards'
import { CARD_BACK_IMAGE, STAR_CARDS } from '../data/cards'

interface CollectionPanelProps {
  cards: StarCard[]
  total: number
  onShowProbability: () => void
}

const rarityLabels = ['S', 'R', 'R', 'A', 'R', 'A']

export function CollectionPanel({ cards, total, onShowProbability }: CollectionPanelProps) {
  const collectedIds = new Set(cards.map((card) => card.id))
  const progress = Math.min((cards.length / total) * 100, 100)

  return (
    <section className="collection-panel" id="collection-panel" aria-label="我的星愿图鉴">
      <div className="collection-heading">
        <span className="collection-count">已收集 {cards.length} / {total}</span>
        <button className="probability-link" type="button" onClick={onShowProbability}>升星与概率 <span aria-hidden="true">›</span></button>
      </div>
      <div className="collection-list">
        {STAR_CARDS.map((card, index) => {
          const isCollected = collectedIds.has(card.id)
          return (
            <div className={`collection-thumb ${isCollected ? 'is-collected' : ''}`} key={card.id} title={card.name}>
              <img src={card.image} alt={isCollected ? card.name : '未收集角色'} loading="lazy" />
              <span className={`rarity-badge rarity-${rarityLabels[index].toLowerCase()}`}>{rarityLabels[index]}</span>
            </div>
          )
        })}
        <div className="collection-thumb hidden-thumb" title="隐藏款">
          <img src={CARD_BACK_IMAGE} alt="隐藏款剪影" loading="lazy" />
          <span className="rarity-badge rarity-hidden">SSS</span>
          <span className="hidden-label">隐藏</span>
        </div>
      </div>
      <div className="collection-progress">
        <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
        <span>{cards.length} / {total} COLLECTED</span>
      </div>
    </section>
  )
}
