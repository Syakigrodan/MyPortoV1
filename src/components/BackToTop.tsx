import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { tactileSound } from '@/lib/sound'
import { useLang } from '@/lib/lang'

interface BackToTopProps {
  onScrollTop: () => void
}

export function BackToTop({ onScrollTop }: BackToTopProps) {
  const { t } = useLang()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      data-testid="back-to-top"
      data-cursor="TOP"
      aria-label={t('backToTop')}
      title={t('backToTop')}
      onClick={() => {
        tactileSound.playTick(980)
        onScrollTop()
      }}
      className="no-print fixed bottom-6 right-5 z-40 flex h-11 w-11 items-center justify-center border border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-1 sm:right-8"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  )
}
