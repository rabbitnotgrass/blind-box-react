interface BrandHeaderProps {
  collected: number
  total: number
}

export function BrandHeader({ collected, total }: BrandHeaderProps) {
  return (
    <header className="brand-header">
      <a className="brand" href="#" aria-label="ASTRA 星愿盲盒首页">
        <span className="brand-mark" aria-hidden="true">✧</span>
        <span className="brand-name">ASTRA</span>
      </a>
      <div className="header-collection">
        <span className="header-star" aria-hidden="true">✦</span>
        <span>星愿收藏</span>
        <strong>{collected} / {total}</strong>
      </div>
    </header>
  )
}
