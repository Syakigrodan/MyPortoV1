import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Palette, Rocket, Wrench } from 'lucide-react'
import { tactileSound } from '@/lib/sound'
import { useLang } from '@/lib/lang'

export function ProcessSection() {
  const { t } = useLang()
  const [active, setActive] = useState(0)

  const steps = useMemo(
    () => [
      {
        num: '01',
        title: t('processDesignTitle'),
        body: t('processDesignBody'),
        tools: t('processDesignTools'),
        icon: Palette,
      },
      {
        num: '02',
        title: t('processBuildTitle'),
        body: t('processBuildBody'),
        tools: t('processBuildTools'),
        icon: Wrench,
      },
      {
        num: '03',
        title: t('processShipTitle'),
        body: t('processShipBody'),
        tools: t('processShipTools'),
        icon: Rocket,
      },
    ],
    [t],
  )

  return (
    <section id="process" className="scroll-mt-16 border-b border-[var(--rule)] bg-[var(--bg-elevated)] py-20 md:py-28">
      <div className="editorial-container">
        <div data-reveal className="mb-12">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            {t('processTag')}
          </div>
          <h2 className="mt-3 pb-[0.06em] font-display text-[clamp(2rem,1.2rem+3.2vw,4.2rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.02em] text-[var(--ink)]">
            {t('processHeadingStart')}{' '}
            <span className="font-serif-editorial font-normal italic normal-case tracking-[-0.01em] text-[var(--accent)]">
              {t('processHeadingItalic')}
            </span>
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, idx) => {
            const Icon = step.icon
            const isActive = active === idx
            return (
              <motion.button
                key={step.num}
                type="button"
                data-reveal
                onMouseEnter={() => setActive(idx)}
                onFocus={() => setActive(idx)}
                onClick={() => {
                  tactileSound.playTick()
                  setActive(idx)
                }}
                initial={false}
                animate={{ y: isActive ? -4 : 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative flex min-h-[260px] flex-col border p-6 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--bg-panel)] shadow-[var(--shadow-card)]'
                    : 'border-[var(--rule)] bg-[var(--bg)] hover:border-[var(--rule-strong)]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                    {t('processStepLabel')} {step.num}
                  </div>
                  <span
                    className={`flex h-10 w-10 items-center justify-center border transition-colors duration-300 ${
                      isActive
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'border-[var(--rule)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] group-hover:text-[var(--accent)]'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-8 font-display text-2xl font-bold uppercase tracking-[-0.01em] text-[var(--ink)] md:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)] md:text-[15px]">
                  {step.body}
                </p>

                <div className="mt-6 border-t border-[var(--rule)] pt-4 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                  {step.tools}
                </div>

                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2px] bg-[var(--accent)] transition-all duration-500 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}