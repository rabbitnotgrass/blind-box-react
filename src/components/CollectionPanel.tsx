import type { StarCard } from '../data/cards'

interface CollectionPanelProps {
  cards: StarCard[]
  total: number
}

export function CollectionPanel({ cards, total }: CollectionPanelProps) {
  const progress = Math.min((cards.length / total) * 100, 100)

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
              <img src={card.image} alt={card.name} loading="lazy" />
            </div>
          ))}
        </div>
      ) : (
        <div className="collection-empty">开启第一份星愿，让图鉴亮起来 ✦</div>
      )}
      <div className="collection-progress">
        <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
        <span>{cards.length} / {total} COLLECTED</span>
      </div>
    </section>
  )
}
