import { useCallback, useEffect, useRef, useState } from 'react'
import { BrandHeader } from './components/BrandHeader'
import { CollectionPanel } from './components/CollectionPanel'
import { OpeningModal, type OpeningPhase } from './components/OpeningModal'
import { PackGrid } from './components/PackGrid'
import { PACK_COUNT, starCards, type StarCard } from './data/cards'
import './App.css'

function App() {
  const [inventory, setInventory] = useState<StarCard[]>([])
  const [usedPackIds, setUsedPackIds] = useState<number[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [phase, setPhase] = useState<OpeningPhase>('box')
  const [currentCard, setCurrentCard] = useState<StarCard | null>(null)
  const timers = useRef<number[]>([])

  const clearTimers = useCallback(() => {
    timers.current.forEach(window.clearTimeout)
    timers.current = []
  }, [])

  const closeModal = useCallback(() => {
    clearTimers()
    setModalOpen(false)
    setPhase('box')
    setCurrentCard(null)
  }, [clearTimers])

  const openPack = (packId: number) => {
    if (modalOpen || usedPackIds.includes(packId)) return

    const card = starCards[Math.floor(Math.random() * starCards.length)]
    setCurrentCard(card)
    setModalOpen(true)
    setPhase('box')
    setUsedPackIds((current) => [...current, packId])

    timers.current.push(window.setTimeout(() => setPhase('card'), 1450))
    timers.current.push(window.setTimeout(() => setPhase('result'), 2300))
    timers.current.push(window.setTimeout(() => {
      setInventory((current) => [card, ...current])
    }, 3150))
  }

  const shareCard = async () => {
    if (!currentCard) return
    const shareText = `我在 ASTRA 星愿盲盒抽到了「${currentCard.name}」✨`

    if (navigator.share) {
      try {
        await navigator.share({ title: '我的星愿卡', text: shareText })
      } catch {
        // The user may dismiss the native share sheet.
      }
      return
    }

    try {
      await navigator.clipboard.writeText(shareText)
      window.alert('星愿内容已复制，快去分享吧！')
    } catch {
      window.prompt('复制这份星愿：', shareText)
    }
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && modalOpen) closeModal()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [modalOpen, closeModal])

  useEffect(() => () => clearTimers(), [clearTimers])

  useEffect(() => {
    document.body.classList.toggle('modal-open', modalOpen)
    return () => document.body.classList.remove('modal-open')
  }, [modalOpen])

  const progress = Math.min((inventory.length / PACK_COUNT) * 100, 100)

  return (
    <main className="astra-page">
      <div className="astra-container">
        <BrandHeader collected={inventory.length} total={PACK_COUNT} />

        <section className="selection-section" aria-labelledby="selection-title">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">MYSTIC COLLECTION</span>
              <h1 id="selection-title">选择一个星愿盲盒</h1>
            </div>
            <div className="opened-count">
              <span>本轮已开启</span>
              <strong>{usedPackIds.length}<i> / {PACK_COUNT}</i></strong>
            </div>
          </div>

          <PackGrid usedPackIds={usedPackIds} onOpen={openPack} />

          <div className="progress-row" aria-label={`已收集 ${inventory.length} 张`}>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span>{inventory.length} / {PACK_COUNT} COLLECTED</span>
          </div>
        </section>

        <CollectionPanel cards={inventory} />

        <footer className="page-footer">FOLLOW THE STARS · FIND YOUR MAGIC</footer>
      </div>

      <OpeningModal
        open={modalOpen}
        phase={phase}
        card={currentCard}
        onClose={closeModal}
        onShare={shareCard}
      />
    </main>
  )
}

export default App
