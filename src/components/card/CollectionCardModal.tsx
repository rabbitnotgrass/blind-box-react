import type { StarCard } from '../../data/cards'
import { BaseModal } from '../modal/BaseModal'

interface CollectionCardModalProps {
  card: StarCard
  isCollected: boolean
  onClose: () => void
}

export function CollectionCardModal({ card, isCollected, onClose }: CollectionCardModalProps) {
  const isLockedHiddenCard = card.rarity === 'SSS' && !isCollected

  return (
    <BaseModal onClose={onClose} ariaLabel={isCollected ? `卡牌详情：${card.name}` : '未解锁卡牌'} contentClassName="collection-preview-dialog">
      <button className="modal-close" type="button" onClick={onClose} aria-label="关闭">×</button>
      <div className={`collection-preview-card ${isLockedHiddenCard ? 'is-hidden-silhouette' : ''} ${!isCollected && !isLockedHiddenCard ? 'is-locked' : ''}`}>
        <img src={card.image} alt={isCollected ? card.name : isLockedHiddenCard ? '隐藏款剪影' : '未解锁卡牌'} />
        <span className={`rarity-badge rarity-${card.rarity.toLowerCase()}`}>{card.rarity}</span>
        {isLockedHiddenCard && <span className="collection-preview-hidden-label">隐藏款</span>}
      </div>
      <div className="collection-preview-copy">
        <span className="collection-preview-eyebrow">{isCollected ? 'COLLECTED STAR' : 'UNLOCK THIS STAR'}</span>
        <h2>{isCollected ? card.name : isLockedHiddenCard ? '神秘隐藏款' : '尚未收集'}</h2>
        <p>{isCollected ? card.description : isLockedHiddenCard ? '这是一张隐藏星愿卡，收集后即可揭晓完整卡面。' : '开启盲盒，收集这张星愿卡后即可查看完整卡面与介绍。'}</p>
        {!isCollected && <span className="collection-preview-status">✦ 尚未解锁</span>}
      </div>
    </BaseModal>
  )
}
