import { useEffect, type ReactNode } from 'react'

interface BaseModalProps {
  children: ReactNode
  onClose: () => void
  ariaLabel: string
  contentClassName?: string
}

export function BaseModal({ children, onClose, ariaLabel, contentClassName = '' }: BaseModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className={contentClassName} role="dialog" aria-modal="true" aria-label={ariaLabel}>
        {children}
      </section>
    </div>
  )
}
