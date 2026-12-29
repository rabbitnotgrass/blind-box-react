import type { StarCard } from '../data/cards'
import boxImage from '../assets/astra-box.webp'
import cardBack from '../assets/card-back.webp'

export type OpeningPhase = 'box' | 'box-exit' | 'card' | 'reveal' | 'result'

interface OpeningModalProps {
  open: boolean
  phase: OpeningPhase
  card: StarCard | null
  onClose: () => void
  onShare: () => void
}

export function OpeningModal({ open, phase, card, onClose, onShare }: OpeningModalProps) {
  if (!open) return null

  const boxVisible = phase === 'box' || phase === 'box-exit'

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className="opening-stage" role="dialog" aria-modal="true" aria-label="盲盒开启结果">
        <div className="stage-glow" aria-hidden="true" />
        <button className="modal-close" type="button" onClick={onClose} aria-label="关闭">×</button>

        <p className="opening-label">
          {boxVisible ? '✦ 星愿正在降临 ✦' : phase === 'result' ? `✦ ${card?.rarity ?? ''} · 星愿已降临 ✦` : '✧ 命运为你翻开这一页 ✧'}
        </p>

        {boxVisible && (
          <img className={`box-reveal ${phase === 'box-exit' ? 'is-exiting' : ''}`} src={boxImage} alt="ASTRA 星愿盲盒" />
        )}

        {!boxVisible && card && (
          <div className="card-perspective">
            <div className={`card-flipper ${phase === 'reveal' || phase === 'result' ? 'is-flipped' : ''}`}>
              <div className="card-face card-back"><img src={cardBack} alt="卡牌背面" /></div>
              <div className="card-face card-front"><img src={card.image} alt={card.name} /></div>
            </div>
          </div>
        )}

        {phase === 'result' && card ? (
          <div className="result-copy">
            <span className="result-eyebrow">YOUR STAR IS HERE</span>
            <h2>{card.name}</h2>
            <p>{card.description}</p>
            <div className="result-actions">
              <button className="action-button action-ghost" type="button" onClick={onShare}>分享这份星愿</button>
              <button className="action-button action-primary" type="button" onClick={onClose}>再选一个 ✦</button>
            </div>
          </div>
        ) : (
          <p className="opening-hint">
            {boxVisible ? '正在拆开你的专属星愿…' : phase === 'card' ? '轻轻翻开，看看你的专属星愿' : ''}
          </p>
        )}
      </section>
    </div>
  )
}
