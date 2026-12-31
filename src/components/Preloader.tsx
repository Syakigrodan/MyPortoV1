import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLang } from '@/lib/lang'

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const { t } = useLang()
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (!visible) {
      onComplete()
      return
    }

    let rafId = 0
    const start = performance.now()
    const duration = 850

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setVisible(false)
          onComplete()
        }, 160)
      }
    }

    rafId = requestAnimationFrame(tick)

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        cancelAnimationFrame(rafId)
        setVisible(false)
        onComplete()
      }
    }
    window.addEventListener('keydown', handleKey)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('keydown', handleKey)
    }
  }, [visible, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.72, ease: [0.77, 0, 0.175, 1] },
          }}
          onClick={() => {
            setVisible(false)
            onComplete()
          }}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#0E0E0D] px-6 py-8 text-[#F2EFE9] md:px-12 md:py-10 cursor-pointer select-none"
          aria-label={t('preloaderAria')}
        >
          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9A948A]">
            <span>SYAKIRANA AURIELI PASA // PORTFOLIO</span>
            <span>{t('preloaderSkip')}</span>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between border-b border-[rgba(242,239,233,0.14)] pb-4">
              <span className="font-serif-editorial italic text-2xl md:text-4xl text-[#9A948A]">
                {t('preloaderLoading')}
              </span>
              <span className="font-display text-6xl font-extrabold tracking-tight tabular-nums md:text-9xl min-w-[3.2ch] text-right inline-block">
                {String(progress).padStart(3, '0')}
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-[rgba(242,239,233,0.12)]">
              <div
                className="h-full bg-[#00E5FF] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#7A746B]">
            <span>NEXT.JS · TYPESCRIPT · LARAVEL · SUPABASE</span>
            <span>6.2088° S, 106.8456° E</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
