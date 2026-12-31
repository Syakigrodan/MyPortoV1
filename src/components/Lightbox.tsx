import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLang } from '@/lib/lang'

export function Zoomable({ src, caption, className }: { src: string; caption: string; className: string }) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={`${t('zoomEnlarge')}: ${caption}`} className="group block w-full overflow-hidden border border-[var(--rule)] hover:border-[var(--accent)]">
        <img src={src} alt={caption} loading="lazy" decoding="async" width={1200} height={900} className={`${className} w-full transition-transform duration-500 group-hover:scale-110`} />
      </button>
      {open && createPortal(
        <div role="dialog" aria-modal="true" data-lenis-prevent onClick={() => setOpen(false)} className="zoom-in fixed inset-0 z-[120] flex flex-col items-center justify-center gap-3 bg-black/90 p-4">
          <img src={src} alt={caption} decoding="async" width={1600} height={1200} className="max-h-[80vh] max-w-full object-contain" />
          <p className="text-center text-sm text-white">{caption}</p>
          <button type="button" className="border border-white px-4 py-2 text-xs text-white">{t('zoomClose')}</button>
        </div>, document.body)}
    </>
  )
}
