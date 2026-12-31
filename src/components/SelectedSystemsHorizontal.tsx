import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import type { ProjectCaseStudy } from '@/data/portfolioData'
import { tactileSound } from '@/lib/sound'
import { useLang } from '@/lib/lang'

gsap.registerPlugin(ScrollTrigger)

interface SelectedSystemsHorizontalProps {
  projects: ProjectCaseStudy[]
  onSelectProject: (project: ProjectCaseStudy) => void
}

export function SelectedSystemsHorizontal({
  projects,
  onSelectProject,
}: SelectedSystemsHorizontalProps) {
  const wrapperRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const mobileRailRef = useRef<HTMLDivElement | null>(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [progress, setProgress] = useState(0)
  const { t, l } = useLang()

  useEffect(() => {
    const wrapper = wrapperRef.current
    const track = trackRef.current
    if (!wrapper || !track) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches
    if (reduced || !isDesktop) return

    const ctx = gsap.context(() => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96)

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          end: () => `+=${Math.max(900, getDistance())}`,
          onUpdate: (self) => {
            setProgress(self.progress)
            const nextIdx = Math.min(
              projects.length - 1,
              Math.floor(self.progress * projects.length),
            )
            setActiveIdx(nextIdx)
          },
        },
      })
    }, wrapper)

    return () => ctx.revert()
  }, [projects.length])

  const scrollMobile = (dir: -1 | 1) => {
    if (!mobileRailRef.current) return
    tactileSound.playTick()
    const cardWidth = mobileRailRef.current.clientWidth * 0.85
    mobileRailRef.current.scrollBy({ left: dir * cardWidth, behavior: 'smooth' })
  }

  return (
    <section
      id="work"
      ref={wrapperRef}
      className="relative border-b border-[var(--rule)] bg-[var(--bg)] py-16 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-20 overflow-hidden"
    >
      {/* Section Header */}
      <div className="editorial-container mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            {t('featuredTag')}
          </div>
          <h2 className="mt-2 pb-[0.1em] font-display text-[clamp(2rem,1.2rem+3.2vw,4rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
            {t('featuredHeadingStart')}{' '}
            <em className="font-serif-editorial font-normal lowercase italic text-[var(--ink-muted)]">
              {t('featuredHeadingItalic')}
            </em>
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-3 font-mono-tech text-xs text-[var(--ink-muted)]">
            <span>
              {String(activeIdx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <div className="h-[2px] w-32 bg-[var(--rule)]">
              <div
                className="h-full bg-[var(--accent)] transition-[width] duration-100"
                style={{ width: `${Math.max(12, Math.round(progress * 100))}%` }}
              />
            </div>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => scrollMobile(-1)}
              aria-label={t('prevProject')}
              className="flex h-9 w-9 items-center justify-center border border-[var(--rule-strong)] bg-[var(--bg-panel)] text-[var(--ink)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollMobile(1)}
              aria-label={t('nextProject')}
              className="flex h-9 w-9 items-center justify-center border border-[var(--rule-strong)] bg-[var(--bg-panel)] text-[var(--ink)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Pinned Horizontal Track */}
      <div className="hidden lg:block w-full overflow-visible">
        <div
          ref={trackRef}
          className="flex items-stretch gap-8 pl-[var(--gutter)] pr-24 will-change-transform"
        >
          {projects.map((proj) => (
            <article
              key={proj.id}
              onClick={() => {
                tactileSound.playClick()
                onSelectProject(proj)
              }}
              data-cursor="VIEW CASE"
              className="group relative flex w-[58vw] max-w-[780px] shrink-0 cursor-pointer flex-col justify-between border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-6 transition-colors duration-300 hover:border-[var(--accent)]"
            >
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-[var(--rule)] pb-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  <span>
                    <strong className="mr-2 text-[var(--accent)]">{proj.index}</strong>
                    {l(proj.role)}
                  </span>
                  <span>{proj.year}</span>
                </div>

                {proj.screenshots[0] ? (
                  <img
                    src={proj.screenshots[0]}
                    alt={`${t('screenshotAlt')} ${proj.title}`}
                    loading="lazy"
                    decoding="async"
                    width={1440}
                    height={900}
                    className="aspect-[16/9] w-full border border-[var(--rule)] bg-[var(--bg-elevated)] object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[16/9] w-full flex-col items-center justify-center border border-[var(--rule)] bg-[var(--bg-elevated)] p-4 text-center">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
                      {t('noScreenshot')}
                    </span>
                    <span className="mt-2 text-xs text-[var(--ink-muted)]">{l(proj.subtitle)}</span>
                  </div>
                )}

                <div className="mt-5 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] xl:text-3xl">
                      {proj.title}
                    </h3>
                    <p className="mt-1 font-mono-tech text-xs text-[var(--ink-muted)]">
                      {l(proj.subtitle)}
                    </p>
                  </div>
                  <div className="shrink-0 border border-[var(--rule-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-right">
                    <div className="font-mono-tech text-lg font-medium text-[var(--accent)]">
                      {l(proj.heroMetric)}
                    </div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {t('scope')}
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {l(proj.summary)}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--rule)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--rule)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]">
                  <span>{t('inspect')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Mobile / Tablet Snap Carousel */}
      <div
        ref={mobileRailRef}
        className="flex lg:hidden snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4"
      >
        {projects.map((proj) => (
          <article
            key={proj.id}
            onClick={() => {
              tactileSound.playClick()
              onSelectProject(proj)
            }}
            className="flex w-[86vw] sm:w-[70vw] shrink-0 snap-start flex-col justify-between border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-4"
          >
            <div>
              <div className="mb-3 flex items-center justify-between font-mono-tech text-[11px] text-[var(--ink-muted)]">
                <span>
                  <strong className="mr-1.5 text-[var(--accent)]">{proj.index}</strong>
                  {proj.year}
                </span>
                <span className="text-[var(--accent)]">{l(proj.heroMetric)}</span>
              </div>
              {proj.screenshots[0] ? (
                <img
                  src={proj.screenshots[0]}
                  alt={`Screenshot ${proj.title}`}
                  loading="lazy"
                  decoding="async"
                  width={1440}
                  height={900}
                  className="mt-3 aspect-[16/9] w-full border border-[var(--rule)] bg-[var(--bg-elevated)] object-cover object-top"
                />
              ) : (
                <div className="mt-3 flex aspect-[16/9] w-full items-center justify-center border border-[var(--rule)] bg-[var(--bg-elevated)] px-3 text-center font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  {t('noScreenshot')}
                </div>
              )}
              <h3 className="mt-4 font-display text-xl font-bold text-[var(--ink)]">{proj.title}</h3>
              <p className="mt-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                {l(proj.subtitle)}
              </p>
              <p className="mt-3 text-sm text-[var(--ink-secondary)] line-clamp-3">{l(proj.summary)}</p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[var(--rule)] pt-3 font-mono-tech text-[11px] text-[var(--accent)]">
              <span>{t('inspectProject')}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
