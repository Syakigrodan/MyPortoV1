import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLang } from '@/lib/lang'

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const { t } = useLang()
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!visible) {
      onComplete()
      return
    }

    let rafId = 0
    const start = performance.now()
    const duration = 700

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      // Ease in-out cubic for a smoother, distinct feel
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      setProgress(Math.round(eased * 100))

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setVisible(false)
          onComplete()
        }, 180)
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
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } }}
          onClick={() => {
            setVisible(false)
            onComplete()
          }}
          className="fixed inset-0 z-[120] flex cursor-pointer select-none items-center justify-center bg-[var(--bg)] px-6 text-[var(--ink)]"
          aria-label={t('preloaderAria')}
        >
          <div className="absolute right-6 top-6 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--ink-muted)] md:right-10 md:top-8">
            {t('preloaderSkip')}
          </div>

          <div className="flex w-full max-w-[320px] flex-col items-center gap-5 text-center md:max-w-[360px]">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.32em] text-[var(--ink-muted)]">
              Syakirana Aurieli Pasa
            </span>

            <div className="flex items-start justify-center font-display font-extrabold leading-none tracking-tight tabular-nums">
              <span className="text-7xl md:text-8xl">{progress}</span>
              <span className="mt-2 text-2xl text-[var(--accent)] md:mt-3 md:text-3xl">%</span>
            </div>

            <div className="h-[3px] w-full overflow-hidden rounded-full bg-[var(--rule-strong)]">
              <div
                className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="font-serif-editorial text-base italic text-[var(--ink-muted)] md:text-lg">
              {t('preloaderLoading')}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
