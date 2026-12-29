import { BOX_IMAGE } from '../data/cards'

interface PackGridProps {
  onOpen: (packNumber: number) => void
}

export function PackGrid({ onOpen }: PackGridProps) {
  return (
    <div className="pack-grid">
      {Array.from({ length: 6 }, (_, index) => (
        <button
          className="pack-button"
          key={index}
          type="button"
          onClick={() => onOpen(index + 1)}
          aria-label={`开启星愿盲盒 ${index + 1}`}
        >
          <span className="pack-art">
            <img src={BOX_IMAGE} alt="" loading="lazy" />
          </span>
          <span className="pack-name">星愿盲盒 {index + 1}</span>
          <span className="pack-hint">点击开启 ✦</span>
        </button>
      ))}
    </div>
  )
}
