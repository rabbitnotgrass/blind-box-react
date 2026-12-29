import boxImage from '../assets/astra-box.webp'

interface PackGridProps {
  onOpen: () => void
}

export function PackGrid({ onOpen }: PackGridProps) {
  return (
    <div className="pack-grid">
      {Array.from({ length: 6 }, (_, index) => {
        const packId = index + 1

        return (
          <button
            className="pack-button"
            key={packId}
            type="button"
            onClick={onOpen}
            aria-label={`开启星愿盲盒 ${packId}`}
          >
            <span className="pack-number">{String(packId).padStart(2, '0')}</span>
            <img className="pack-image" src={boxImage} alt="" />
            <span className="pack-title">星愿盲盒 {packId}</span>
            <span className="pack-hint">点击开启 ✦</span>
          </button>
        )
      })}
    </div>
  )
}
