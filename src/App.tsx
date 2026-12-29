import { useCallback, useState } from 'react'
import { CollectionPanel } from './components/CollectionPanel'
import { OpeningModal } from './components/OpeningModal'
import { PackGrid } from './components/PackGrid'
import { STAR_CARDS, type StarCard } from './data/cards'
import './App.css'

function App() {
  const [inventory, setInventory] = useState<StarCard[]>([])
  const [activeCard, setActiveCard] = useState<StarCard | null>(null)
  const totalPacks = 6
  const collected = Math.min(inventory.length, totalPacks)

  const openPack = useCallback(() => {
    const card = STAR_CARDS[Math.floor(Math.random() * STAR_CARDS.length)]
    setActiveCard(card)
  }, [])

  const closeModal = useCallback(() => setActiveCard(null), [])
  const collectCard = useCallback((card: StarCard) => {
    setInventory((current) => [card, ...current])
  }, [])

  return (
    <main className="astra-page">
      <div className="astra-shell">
        <header className="site-header">
          <a className="brand" href="#" aria-label="ASTRA 首页"><span>✧</span> ASTRA</a>
          <div className="header-collection"><span>✦</span><span>星愿收藏</span><strong>{collected} / {totalPacks}</strong></div>
        </header>

        <section className="selection-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">MYSTIC COLLECTION</span>
              <h1>选择一个星愿盲盒</h1>
            </div>
            <div className="opened-count"><span>本轮已开启</span><strong>{inventory.length}<i> / {totalPacks}</i></strong></div>
          </div>
          <PackGrid onOpen={openPack} />
          <div className="main-progress">
            <div className="progress-track"><span style={{ width: `${(collected / totalPacks) * 100}%` }} /></div>
            <span>{collected} / {totalPacks} COLLECTED</span>
          </div>
        </section>

        <CollectionPanel cards={inventory} total={totalPacks} />
        <footer className="site-footer">FOLLOW THE STARS · FIND YOUR MAGIC</footer>
      </div>
      {activeCard && <OpeningModal card={activeCard} onClose={closeModal} onCollected={collectCard} />}
    </main>
  )
}

export default App
