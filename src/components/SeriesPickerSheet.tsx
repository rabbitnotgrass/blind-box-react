import { BOX_IMAGE, STAR_CARDS } from '../data/cards'

interface SeriesPickerSheetProps {
  onClose: () => void
  onSelect: () => void
}

const series = [
  { name: '发疯动物园', progress: '0 / 12' },
  { name: '暗黑天使', progress: '0 / 12' },
  { name: '十二生肖', progress: '0 / 12' },
  { name: '圣光天使', progress: '0 / 12' },
  { name: '十二星座', progress: '0 / 12' },
  { name: '山海神兽', progress: '0 / 12' },
  { name: '星际机甲', progress: '0 / 12' },
  { name: '花境精灵', progress: '0 / 7', available: true },
]

export function SeriesPickerSheet({ onClose, onSelect }: SeriesPickerSheetProps) {
  return (
    <div className="series-sheet-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="series-sheet" role="dialog" aria-modal="true" aria-labelledby="series-sheet-title">
        <div className="series-sheet-handle" aria-hidden="true" />
        <div className="series-sheet-heading">
          <div>
            <span className="series-sheet-kicker">COLLECTION</span>
            <h2 id="series-sheet-title">挑选盲盒系列</h2>
            <p>探索不同主题，收集专属惊喜</p>
          </div>
          <button className="series-sheet-close" type="button" onClick={onClose} aria-label="关闭">×</button>
        </div>
        <div className="series-sheet-progress">
          <span>我的系列收藏</span>
          <strong>0 <i>/</i> 109</strong>
        </div>
        <div className="series-sheet-grid">
          {series.map((item, index) => {
            const image = item.available ? BOX_IMAGE : STAR_CARDS[index % STAR_CARDS.length].image
            return (
              <button
                className={`series-card ${item.available ? 'is-available is-current' : 'is-locked'}`}
                type="button"
                key={item.name}
                disabled={!item.available}
                onClick={onSelect}
              >
                <div className={`series-card-art series-card-art-${index}`}>
                  <img src={image} alt="" loading="lazy" />
                  {item.available && <span className="series-card-current">当前系列</span>}
                  {!item.available && <span className="series-card-lock">即将开放</span>}
                </div>
                <div className="series-card-info">
                  <strong>{item.name}</strong>
                  <span>{item.progress}</span>
                </div>
              </button>
            )
          })}
        </div>
        <p className="series-sheet-footnote">更多主题系列，敬请期待</p>
      </section>
    </div>
  )
}
