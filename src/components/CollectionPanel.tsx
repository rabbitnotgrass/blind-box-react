import type { StarCard } from '../data/cards'

interface CollectionPanelProps {
  cards: StarCard[]
}

export function CollectionPanel({ cards }: CollectionPanelProps) {
  return (
    <section className="collection-panel" aria-label="我的星愿图鉴">
      <div className="collection-heading">
        <h2>✧ 我的星愿图鉴</h2>
        <span>{cards.length ? `已收集 ${cards.length} 张` : '尚未收集'}</span>
      </div>
      {cards.length ? (
        <div className="collection-list">
          {cards.map((card, index) => (
            <div className="collection-thumb" key={`${card.id}-${index}`} title={card.name}>
              <img src={card.image} alt={card.name} />
            </div>
          ))}
        </div>
      ) : (
        <p className="collection-empty">开启第一份星愿，让图鉴慢慢闪耀。</p>
      )}
    </section>
  )
}
