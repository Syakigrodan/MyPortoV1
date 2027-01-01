import { TECH } from '../data/techIcons'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { EXPERIENCES, HONORS, PROFILE, PROJECTS } from '@/data/portfolioData'
import { TopoFieldCanvas } from './TopoFieldCanvas'
import { tactileSound } from '@/lib/sound'
import { useLang } from '@/lib/lang'

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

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
            <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  tactileSound.playClick()
                  onExploreWork()
                }}
                data-cursor="SCROLL"
                className="group inline-flex min-h-12 items-center gap-3 border border-[var(--accent)] bg-[var(--accent)] px-6 py-3.5 font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-ink)] transition-transform duration-300 hover:-translate-y-0.5"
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
                className="inline-flex min-h-12 items-center gap-2 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-5 py-3.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>{t('viewCv')}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <div className="flex items-center gap-2 pl-1">
                {PROFILE.github && (
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    data-cursor="GITHUB"
                    className="inline-flex h-11 w-11 items-center justify-center border border-[var(--rule)] bg-[var(--bg-panel)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                )}
                {PROFILE.linkedin && (
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    data-cursor="LINKEDIN"
                    className="inline-flex h-11 w-11 items-center justify-center border border-[var(--rule)] bg-[var(--bg-panel)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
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
