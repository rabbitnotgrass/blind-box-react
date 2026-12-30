import { playSound } from '../utils/sound'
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
          onClick={() => {
            playSound('click')
            onOpen(index + 1)
          }}
          aria-label={`开启第 ${index + 1} 个花境精灵盲盒`}
        >
          <span className="pack-art">
            <img src={BOX_IMAGE} alt="" loading="lazy" />

            <span
              className="pack-foil"
              aria-hidden="true"
              style={{
                maskImage: `url("${BOX_IMAGE}")`,
                WebkitMaskImage: `url("${BOX_IMAGE}")`,
              }}
            />
          </span>
        </button>
      ))}
    </div>
  )
}
