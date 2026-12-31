import { TECH } from '../data/techIcons'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { EXPERIENCES, HONORS, PROFILE, PROJECTS } from '@/data/portfolioData'
import { TopoFieldCanvas } from './TopoFieldCanvas'
import { tactileSound } from '@/lib/sound'
import { useLang } from '@/lib/lang'

interface HeroSectionProps {
  theme: 'ink' | 'paper'
  ready: boolean
  onExploreWork: () => void
  onOpenCv: () => void
}


export function HeroSection({ theme, ready, onExploreWork, onOpenCv }: HeroSectionProps) {
  const rootRef = useRef<HTMLElement | null>(null)
  const [portraitFailed, setPortraitFailed] = useState(false)
  const { t, l } = useLang()

  const internshipCount = EXPERIENCES.filter((e) => !e.isOrganization).length

  useEffect(() => {
    if (!ready || !rootRef.current) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.08,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
      })
    }, rootRef)

    return () => ctx.revert()
  }, [ready])

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative flex min-h-screen flex-col justify-between border-b border-[var(--rule)] pt-14 overflow-hidden"
    >
      {/* Tactile topographic vector field */}
      <TopoFieldCanvas theme={theme} />

      <div className="editorial-container relative z-10 flex flex-1 flex-col justify-center py-12 md:py-16">
        {/* Top Meta Strip */}
        <div
          data-hero-reveal
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rule)] pb-4 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]"
        >
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 bg-[var(--accent)]" />
            {l(PROFILE.availability)}
          </span>
          <span>{t('heroMeta')}</span>
        </div>

        {/* Main 12-Col Editorial Grid */}
        <div className="grid grid-cols-12 items-end gap-8 lg:gap-10">
          <div className="col-span-12 min-w-0 @container lg:col-span-8">
            <h1 className="font-display pb-[0.14em] text-[clamp(1.65rem,7.8cqi,4.35rem)] font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
              <span data-hero-reveal className="block whitespace-nowrap">
                {t('heroLine1')}
              </span>
              <span data-hero-reveal className="mt-1 flex flex-wrap items-baseline gap-x-3 sm:gap-x-4">
                <em className="font-serif-editorial text-[clamp(2.25rem,10.2cqi,5.6rem)] font-normal lowercase italic leading-[1.06] tracking-[-0.01em] text-[var(--accent)]">
                  {t('heroItalic')}
                </em>
                <span>{t('heroLine2')}</span>
              </span>
            </h1>

            <p
              data-hero-reveal
              className="mt-8 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] md:text-xl"
            >
              {l(PROFILE.subHeadline)}
            </p>

            {/* Primary Action Row */}
            <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  tactileSound.playClick()
                  onExploreWork()
                }}
                data-cursor="SCROLL"
                className="group inline-flex items-center gap-3 border border-[var(--accent)] bg-[var(--accent)] px-6 py-3.5 font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-ink)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span>{t('viewProjects')}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  tactileSound.playClick()
                  onOpenCv()
                }}
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-5 py-3.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>{t('viewCv')}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB ↗"
                className="inline-flex items-center gap-2 px-3 py-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] underline decoration-[var(--rule-strong)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:decoration-[var(--accent)]"
              >
                GitHub / Syakigrodan
              </a>

              {PROFILE.linkedin && (
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="LINKEDIN ↗"
                  className="inline-flex items-center gap-2 px-3 py-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] underline decoration-[var(--rule-strong)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:decoration-[var(--accent)]"
                >
                  LinkedIn / Syakirana Aurieli Pasa
                </a>
              )}
            </div>
          </div>

          {/* Right Portrait & Verified Dossier Card */}
          <div data-hero-reveal className="col-span-12 lg:col-span-4">
            <div className="border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-3 shadow-[var(--shadow-card)]">
              <div className="relative aspect-[4/4.0] w-full overflow-hidden border border-[var(--rule)] bg-[#0b0b0a]">
                {portraitFailed ? (
                  <div className="flex h-full w-full items-center justify-center font-serif-editorial text-7xl italic text-[var(--accent)]">
                    {PROFILE.monogram}
                  </div>
                ) : (
                  <img
                    src="/portrait.webp"
                    alt={t('portraitAlt')}
                    width={800}
                    height={1000}
                    decoding="async"
                    fetchPriority="high"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-[50%_12%] scale-[1.06] grayscale contrast-[1.08] transition-all duration-700 hover:grayscale-0 hover:scale-[1.08]"
                  />
                )}
              </div>
              <div className="mt-2.5 border border-[var(--rule)] bg-[var(--bg-elevated)] px-3 py-3 text-center font-display text-lg font-bold uppercase leading-tight text-[var(--ink)]">
                Syakirana Aurieli Pasa
              </div>

              <div className="mt-2.5 border border-[var(--rule)] bg-[var(--bg-elevated)] px-3 py-3 text-center">
                <div className="text-sm font-medium text-[var(--ink)]">Universitas Gunadarma</div>
                <div className="mt-1 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  {l(PROFILE.education.degree)} · <span className="text-[var(--accent)]">{t('gpaShort')} {PROFILE.education.cgpa}</span>
                </div>
              </div>

              <div className="mt-2.5 grid grid-cols-3 gap-px border border-[var(--rule)] bg-[var(--rule)] text-center">
                {[
                  [String(internshipCount), t('statInternships')],
                  [String(PROJECTS.length), t('statProjects')],
                  [String(HONORS.length), t('statCertificates')],
                ].map(([value, label]) => (
                  <div key={label} className="bg-[var(--bg-elevated)] p-2.5">
                    <div className="font-mono-tech text-lg font-medium text-[var(--ink)]">{value}</div>
                    <div className="font-mono-tech text-[10px] uppercase text-[var(--ink-muted)]">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Kinetic Ticker */}
      <div className="relative z-10 border-t border-[var(--rule)] bg-[var(--bg-elevated)] py-3 overflow-hidden">
        <div className="marquee-track flex items-center gap-8 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
          {[...TECH, ...TECH].map((t, idx) => (
            <span key={`${t.name}-${idx}`} className="flex items-center gap-3 whitespace-nowrap">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[var(--accent)]" aria-hidden="true"><path d={t.path} /></svg>
              <span>{t.name}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
