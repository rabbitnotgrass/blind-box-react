import { useEffect, useState } from 'react'
import { BOX_IMAGE, CARD_BACK_IMAGE, type StarCard } from '../data/cards'
import { CanvasEffectLayer } from '../effects/canvas/CanvasEffectLayer'
import { playSound } from '../utils/sound'



interface OpeningModalProps {
  card: StarCard
  onClose: () => void
  onCollected: (card: StarCard) => void
}

export function OpeningModal({ card, onClose, onCollected }: OpeningModalProps) {
  const [phase, setPhase] = useState<'box' | 'card' | 'result'>('box')
  const [flipped, setFlipped] = useState(false)
  const [shareLabel, setShareLabel] = useState('分享这份星愿')

  useEffect(() => {
    const cardTimer = window.setTimeout(() => setPhase('card'), 1450)
    const flipTimer = window.setTimeout(() => {
      playSound('open')
      setFlipped(true)
    }, 2300)
    const resultTimer = window.setTimeout(() => {
      setPhase('result')
      onCollected(card)
    }, 3150)
    return () => {
      window.clearTimeout(cardTimer)
      window.clearTimeout(flipTimer)
      window.clearTimeout(resultTimer)
    }
  }, [card, onCollected])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const share = async () => {
    const text = `我在 ASTRA 星愿盲盒抽到了「${card.name}」✨`
    if (navigator.share) {
      try { await navigator.share({ title: '我的星愿卡', text }) } catch { /* 用户取消分享 */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text)
      setShareLabel('已复制 ✦')
      window.setTimeout(() => setShareLabel('分享这份星愿'), 1600)
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="opening-stage" role="dialog" aria-modal="true" aria-label="盲盒开启结果">
        <button className="modal-close" onClick={onClose} aria-label="关闭">×</button>
        <div className="stage-glow" />
        <CanvasEffectLayer active={phase !== 'box'} layer="behind" />
        <CanvasEffectLayer active={phase !== 'box'} layer="front" />
        <div className="opening-label">
          {phase === 'result' ? `✦ ${card.rarity} · 星愿已降临 ✦` : phase === 'card' ? '✧ 命运为你翻开这一页 ✧' : '✦ 星愿正在降临 ✦'}
        </div>
        {phase === 'box' && <img className="revealed-box" src={BOX_IMAGE} alt="ASTRA 星愿盲盒" />}
        {phase !== 'box' && (
          <div className={`reveal-card ${phase === 'result' ? 'is-visible' : ''}`}>
            <div className={`flip-inner ${flipped ? 'is-flipped' : ''}`}>
              <div className="card-face"><img src={CARD_BACK_IMAGE} alt="卡牌背面" /></div>
              <div className="card-face card-front"><img src={card.image} alt={card.name} /></div>
            </div>
          </div>
        )}
        {phase === 'result' ? (
          <div className="result-copy">
            <div className="result-eyebrow">YOUR STAR IS HERE</div>
            <h2>{card.name}</h2>
            <p>{card.description}</p>
            <div className="result-actions">
              <button className="action-button action-ghost" onClick={share}>{shareLabel}</button>
              <button className="action-button action-primary" onClick={onClose}>再选一个 ✦</button>
            </div>
          </div>
        ) : (
          <p className="opening-hint">{phase === 'card' ? '轻轻翻开，看看你的专属星愿' : '正在拆开你的专属星愿…'}</p>
        )}
      </section>
    </div>
  )
}
