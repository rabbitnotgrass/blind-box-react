import boxImage from '../assets/astra-box.webp'

interface PackGridProps {
  usedPackIds: number[]
  onOpen: (packId: number) => void
}

export function PackGrid({ usedPackIds, onOpen }: PackGridProps) {
  return (
    <div className="pack-grid">
      {Array.from({ length: 6 }, (_, index) => {
        const packId = index + 1
        const used = usedPackIds.includes(packId)

        return (
          <button
            className={`pack-button ${used ? 'is-used' : ''}`}
            key={packId}
            type="button"
            disabled={used}
            onClick={() => onOpen(packId)}
            aria-label={used ? `星愿盲盒 ${packId} 已开启` : `开启星愿盲盒 ${packId}`}
          >
            <span className="pack-number">{String(packId).padStart(2, '0')}</span>
            <img className="pack-image" src={boxImage} alt="" />
            <span className="pack-title">星愿盲盒 {packId}</span>
            <span className="pack-hint">{used ? '已开启' : '点击开启 ✦'}</span>
          </button>
        )
      })}
    </div>
  )
}
