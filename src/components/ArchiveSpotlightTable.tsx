import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { ProjectCaseStudy, ProjectFilter } from '@/data/portfolioData'
import { tactileSound } from '@/lib/sound'
import { useLang } from '@/lib/lang'
import type { UIStringKey } from '@/data/i18n'

interface ArchiveSpotlightTableProps {
  projects: ProjectCaseStudy[]
  onSelectProject: (project: ProjectCaseStudy) => void
}

const FILTERS: { id: ProjectFilter; key: UIStringKey }[] = [
  { id: 'all', key: 'filterAll' },
  { id: 'fullstack', key: 'filterFullstack' },
  { id: 'python-ai', key: 'filterPythonAi' },
  { id: 'systems', key: 'filterSystems' },
]

export function ArchiveSpotlightTable({ projects, onSelectProject }: ArchiveSpotlightTableProps) {
  const { t, l } = useLang()
  const [filter, setFilter] = useState<ProjectFilter>('all')
  const [hovered, setHovered] = useState<ProjectCaseStudy | null>(null)
  const [cursorXY, setCursorXY] = useState({ x: 0, y: 0 })

  const visible =
    filter === 'all' ? projects : projects.filter((p) => p.tags.includes(filter))

  const countFor = (f: ProjectFilter) =>
    f === 'all' ? projects.length : projects.filter((p) => p.tags.includes(f)).length

  return (
    <div
      id="portfolio-archive"
      className="relative border-b border-[var(--rule)] bg-[var(--bg)] py-20 md:py-28"
      onMouseMove={(e) => setCursorXY({ x: e.clientX, y: e.clientY })}
    >
      <div className="editorial-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              {t('archiveTag')}
            </div>
            <h2 className="mt-2 pb-[0.06em] font-display text-[clamp(1.9rem,1.2rem+2.8vw,3.5rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
              {t('archiveHeadingStart')}{' '}
              <em className="font-serif-editorial font-normal lowercase italic text-[var(--ink-muted)]">
                {t('archiveHeadingItalic')}
              </em>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 border border-[var(--rule)] bg-[var(--bg-elevated)] p-1">
            {FILTERS.map((f) => {
              const active = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    tactileSound.playTick()
                    setFilter(f.id)
                  }}
                  className={`relative px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.12em] transition-colors ${
                    active ? 'text-[var(--accent-ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="archive-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 bg-[var(--accent)]"
                    />
                  )}
                  <span className="relative z-10">
                    {t(f.key)} ({String(countFor(f.id)).padStart(2, '0')})
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Spotlight Table */}
        <div
          className="border-t border-[var(--rule-strong)]"
          onMouseLeave={() => setHovered(null)}
        >
          {visible.map((proj) => {
            const dimmed = hovered !== null && hovered.id !== proj.id
            return (
              <div
                key={proj.id}
                role="button"
                tabIndex={0}
                onMouseEnter={() => {
                  tactileSound.playTick(760)
                  setHovered(proj)
                }}
                onClick={() => {
                  tactileSound.playClick()
                  onSelectProject(proj)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectProject(proj)
                  }
                }}
                data-cursor={t('cursorInspect')}
                className={`group grid cursor-pointer grid-cols-12 items-center gap-4 border-b border-[var(--rule)] py-5 transition-opacity duration-200 ${
                  dimmed ? 'opacity-35' : 'opacity-100'
                }`}
              >
                <div className="col-span-2 sm:col-span-1 font-mono-tech text-xs text-[var(--accent)]">
                  {proj.index}
                </div>

                <div className="col-span-10 sm:col-span-5 lg:col-span-4">
                  <div className="font-display text-lg font-bold tracking-tight text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-2 md:text-2xl">
                    {proj.title}
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[11px] text-[var(--ink-muted)] md:hidden">
                    {l(proj.heroMetric)} · {proj.stack.slice(0, 3).join(' · ')}
                  </div>
                </div>

                <div className="hidden lg:block lg:col-span-4 font-mono-tech text-xs text-[var(--ink-muted)]">
                  {proj.stack.slice(0, 4).join('  /  ')}
                </div>

                <div className="hidden sm:block sm:col-span-4 lg:col-span-2 font-mono-tech text-xs font-medium text-[var(--ink)] text-right sm:text-left lg:text-right">
                  {l(proj.heroMetric)}
                </div>

                <div className="hidden sm:flex sm:col-span-2 lg:col-span-1 items-center justify-end">
                  <span className="inline-flex h-8 w-8 items-center justify-center border border-[var(--rule)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Floating Cursor-Tracked Blueprint Card (Desktop Hover) */}
      {hovered && (
        <div
          className="pointer-events-none fixed left-0 top-0 z-40 hidden w-80 border border-[var(--accent)] bg-[var(--bg-panel)] p-3 shadow-[var(--shadow-card)] lg:block"
          style={{
            transform: `translate3d(${Math.min(
              typeof window !== 'undefined' ? window.innerWidth - 340 : 900,
              cursorXY.x + 28,
            )}px, ${Math.max(70, Math.min(typeof window !== 'undefined' ? window.innerHeight - 240 : 500, cursorXY.y - 110))}px, 0)`,
          }}
          aria-hidden="true"
        >
          {hovered.screenshots[0] ? (
            <img
              src={hovered.screenshots[0]}
              alt={`${t('screenshotAlt')} ${hovered.title}`}
              loading="lazy"
              decoding="async"
              width={1440}
              height={900}
              className="aspect-[16/9] w-full border border-[var(--rule)] bg-[var(--bg-elevated)] object-cover object-top"
            />
          ) : (
            <div className="flex aspect-[16/9] w-full items-center justify-center border border-[var(--rule)] bg-[var(--bg-elevated)] px-3 text-center font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
              {t('noScreenshot')}
            </div>
          )}
          <div className="mt-2.5 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.14em]">
            <span className="text-[var(--ink)]">{hovered.title}</span>
            <span className="text-[var(--accent)]">{l(hovered.heroMetric)}</span>
          </div>
          <p className="mt-1 text-xs text-[var(--ink-muted)] line-clamp-2">{l(hovered.heroMetricLabel)}</p>
        </div>
      )}
    </div>
  )
}
