import { useCallback, useState } from 'react'
import { CollectionPanel } from './components/CollectionPanel'
import { OpeningModal } from './components/OpeningModal'
import { PackGrid } from './components/PackGrid'
import { SeriesPickerSheet } from './components/SeriesPickerSheet'
import { STAR_CARDS, type StarCard, BOX_IMAGE } from './data/cards'
import { playSound } from './utils/sound'
import './App.css'

function App() {
  const [inventory, setInventory] = useState<StarCard[]>([])
  const [activeCard, setActiveCard] = useState<StarCard | null>(null)
  const [showProbability, setShowProbability] = useState(false)
  const [showSeriesPicker, setShowSeriesPicker] = useState(false)
  const totalCards = 7

  const openPack = useCallback((_packNumber: number) => {
    const card = STAR_CARDS[Math.floor(Math.random() * STAR_CARDS.length)]
    setActiveCard(card)
  }, [])

  const closeModal = useCallback(() => setActiveCard(null), [])
  const collectCard = useCallback((card: StarCard) => {
    setInventory((current) => current.some((item) => item.id === card.id) ? current : [card, ...current])
  }, [])

  const scrollToCollection = () => {
    document.getElementById('collection-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <main className="astra-page">
      <div className="astra-shell">
        <header className="activity-heading">
          <h1><span className="title-spark">◆</span>#冬日奇想 抽个盲盒<span className="title-spark">◆</span></h1>
          <p>选一盒，拆开看看</p>
        </header>

        <nav className="series-toolbar" aria-label="盲盒系列">
          <div className="series-group">
            <div className="series-current">
              <img src={BOX_IMAGE} alt="" />
              <strong>花境精灵</strong>
            </div>
            <button className="series-switch" type="button" onClick={() => setShowSeriesPicker(true)}>
              <span aria-hidden="true">▣</span> 换系列
            </button>
          </div>
          <button className="showcase-button" type="button" onClick={scrollToCollection}>我的展柜</button>
        </nav>

        <section className="pack-showcase" aria-label="选择一个盲盒">
          <PackGrid onOpen={openPack} />
        </section>

        <CollectionPanel cards={inventory} total={totalCards} onShowProbability={() => setShowProbability(true)} />
        <p className="collection-caption">6 款常规 · 1 款隐藏</p>
      </div>

      {showSeriesPicker && (
        <SeriesPickerSheet
          onClose={() => setShowSeriesPicker(false)}
          onSelect={() => setShowSeriesPicker(false)}
        />
      )}

      {showProbability && (
        <div className="info-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowProbability(false)
        }}>
          <section className="probability-dialog" role="dialog" aria-modal="true" aria-labelledby="probability-title">
            <button className="info-close" type="button" onClick={() => setShowProbability(false)} aria-label="关闭">×</button>
            <span className="dialog-kicker">COLLECTION GUIDE</span>
            <h2 id="probability-title">升星与概率</h2>
            <p>花境精灵系列共 7 款角色，包含 6 款常规款与 1 款隐藏款。</p>
            <p>收集不同角色可点亮对应图鉴。具体抽取概率以活动实际规则为准。</p>
            <button className="dialog-confirm" type="button" onClick={() => setShowProbability(false)}>知道了</button>
          </section>
        </div>
      )}

      {activeCard && <OpeningModal card={activeCard} onClose={closeModal} onCollected={collectCard} />}
    </main>
  )
}

export default App
