import { BOX_IMAGE, STAR_CARDS } from '../data/cards'

interface SeriesPickerSheetProps {
  onClose: () => void
  onSelect: () => void
}

const series = [
  { name: '发疯动物园', progress: '0 / 12' },
  { name: '暗黑天使', progress: '0 / 12' },
  { name: '十二生肖', progress: '0 / 12' },
  { name: '圣光天使', progress: '0 / 12' },
  { name: '十二星座', progress: '0 / 12' },
  { name: '山海神兽', progress: '0 / 12' },
  { name: '星际机甲', progress: '0 / 12' },
  { name: '花境精灵', progress: '0 / 7', available: true },
]

export function SeriesPickerSheet({ onClose, onSelect }: SeriesPickerSheetProps) {
  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-[rgba(8,5,20,0.68)] backdrop-blur-[7px] animate-[seriesBackdropIn_.22s_ease_both]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="relative max-h-[min(88svh,850px)] w-full max-w-[560px] overflow-y-auto rounded-t-[25px] border border-b-0 border-[rgba(255,222,160,0.24)] bg-[linear-gradient(155deg,#4a254c_0%,#302044_55%,#211b3c_100%)] px-5 pb-[calc(22px+env(safe-area-inset-bottom))] pt-3 text-[#fff2d4] shadow-[0_-18px_65px_rgba(8,3,22,0.42)] animate-[seriesSheetUp_.34s_cubic-bezier(.2,.8,.2,1)_both] min-[700px]:mb-[18px] min-[700px]:rounded-[25px] min-[700px]:border-b min-[700px]:px-6 min-[700px]:pb-6 min-[700px]:pt-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="series-sheet-title"
      >
        <div className="mx-auto mb-[19px] h-1 w-[38px] rounded-[9px] bg-[rgba(255,239,208,0.38)]" aria-hidden="true" />
        <div className="flex items-start justify-between gap-[14px]">
          <div>
            <span className="text-[9px] tracking-[0.24em] text-[#eacb8c]">COLLECTION</span>
            <h2 id="series-sheet-title" className="mb-1 mt-[5px] text-[22px] font-bold tracking-[0.04em]">挑选盲盒系列</h2>
            <p className="m-0 text-xs text-[#c9bfd8]">探索不同主题，收集专属惊喜</p>
          </div>
          <button
            className="h-[34px] w-[34px] shrink-0 rounded-full border border-white/[0.14] bg-white/[0.04] text-2xl leading-none text-[#fff0d3] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f8d88b]"
            type="button"
            onClick={onClose}
            aria-label="关闭"
          >
            ×
          </button>
        </div>

        <div className="my-5 flex items-center justify-between rounded-[10px] border border-[#e8c77b]/[0.17] bg-white/[0.03] px-[13px] py-[10px] text-xs text-[#d9cde2]">
          <span>我的系列收藏</span>
          <strong className="text-sm text-[#ffe3a1]">0 <i className="px-[3px] not-italic text-[#9c8ba9]">/</i> 109</strong>
        </div>

        <div className="grid grid-cols-3 gap-x-[10px] gap-y-[13px] min-[700px]:gap-[15px] max-[360px]:gap-x-[7px] max-[360px]:gap-y-[10px]">
          {series.map((item, index) => {
            const image = item.available ? BOX_IMAGE : STAR_CARDS[index % STAR_CARDS.length].image
            const artBackgrounds = [
              'bg-[radial-gradient(ellipse_at_50%_35%,rgba(245,192,224,0.28),transparent_70%),linear-gradient(145deg,#68405e,#302746)]',
              'bg-[linear-gradient(145deg,#3e345b,#211d3c)]',
              'bg-[linear-gradient(145deg,#71513d,#32233d)]',
              'bg-[linear-gradient(145deg,#3b5270,#28213f)]',
              'bg-[linear-gradient(145deg,#4b4777,#28203f)]',
              'bg-[linear-gradient(145deg,#49605e,#27213d)]',
              'bg-[linear-gradient(145deg,#4b4d72,#28203f)]',
              'bg-[linear-gradient(145deg,#7a4266,#382344)]',
            ]
            return (
              <button
                className={`min-w-0 overflow-hidden rounded-[11px] border border-[rgba(235,208,156,0.19)] bg-white/[0.055] p-0 text-left text-inherit transition-[border-color,box-shadow,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f8d88b] ${item.available ? 'border-[#f3d28b] shadow-[0_0_0_1px_rgba(255,220,153,0.12),0_5px_18px_rgba(8,3,20,0.18)] hover:-translate-y-0.5' : 'cursor-not-allowed opacity-[0.78]'}`}
                type="button"
                key={item.name}
                disabled={!item.available}
                onClick={onSelect}
              >
                <div className={`relative grid h-[clamp(92px,25vw,132px)] place-items-center overflow-hidden min-[700px]:h-[132px] ${artBackgrounds[index]}`}>
                  <img
                    className="h-full w-full object-contain p-2 drop-shadow-[0_5px_8px_rgba(0,0,0,0.32)]"
                    src={image}
                    alt=""
                    loading="lazy"
                  />
                  {item.available && (
                    <span className="absolute right-1.5 top-[7px] whitespace-nowrap rounded-full border border-[#ffe4a3]/[0.42] bg-[rgba(37,25,49,0.78)] px-1.5 py-[3px] text-[9px] text-[#ffe5a7]">
                      当前系列
                    </span>
                  )}
                  {!item.available && (
                    <span className="absolute right-1.5 top-[7px] whitespace-nowrap rounded-full border border-white/[0.14] bg-[rgba(37,25,49,0.78)] px-1.5 py-[3px] text-[9px] text-[#d5c9dc]">
                      即将开放
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-[3px] px-2 pb-[9px] pt-2 max-[360px]:px-1.5 max-[360px]:py-[7px]">
                  <strong className="overflow-hidden text-ellipsis whitespace-nowrap text-xs font-semibold text-[#fff0d1] max-[360px]:text-[11px]">{item.name}</strong>
                  <span className="text-[10px] text-[#bdb0c9]">{item.progress}</span>
                </div>
              </button>
            )
          })}
        </div>
        <p className="mb-0 mt-[15px] text-center text-[11px] tracking-[0.08em] text-[#aa9ab9]">更多主题系列，敬请期待</p>
      </section>
    </div>
  )
}
