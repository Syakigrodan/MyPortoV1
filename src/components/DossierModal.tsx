import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, X } from 'lucide-react'
import { EXPERIENCES, HONORS, PROFILE, PROJECTS } from '@/data/portfolioData'
import { useLang } from '@/lib/lang'

export type CvView = 'cv' | 'pdf' | 'highlights'

interface DossierModalProps {
  open: boolean
  initialView?: CvView
  onClose: () => void
}

const RESUME_EXPERIENCES = [...EXPERIENCES].reverse()
const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured)

export function DossierModal({ open, initialView = 'cv', onClose }: DossierModalProps) {
  const { t, l } = useLang()
  const [view, setView] = useState<CvView>(initialView)

  useEffect(() => {
    if (open) setView(initialView)
  }, [open, initialView])

  const tabs: { id: CvView; label: string }[] = [
    { id: 'cv', label: t('dossierCv') },
    { id: 'pdf', label: t('resumePdfTab') },
    { id: 'highlights', label: t('dossierHighlights') },
  ]

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[105] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="no-print fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col border border-[var(--rule-strong)] bg-[var(--bg)] text-[var(--ink)] shadow-2xl"
          >
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] bg-[var(--bg-elevated)] px-5 py-3.5">
              <div className="flex flex-wrap gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setView(tab.id)}
                    className={`px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.12em] ${
                      view === tab.id
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'border border-[var(--rule)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t('dossierClose')}
                className="flex h-8 w-8 items-center justify-center border border-[var(--rule)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              data-lenis-prevent
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-6 md:p-8"
            >
              {view === 'cv' && (
                <div className="space-y-7 text-sm">
                  <header className="border-b border-[var(--rule-strong)] pb-5">
                    <h2 className="font-display text-3xl font-extrabold uppercase tracking-[-0.02em]">
                      {PROFILE.name}
                    </h2>
                    <div className="mt-1 font-mono-tech text-xs text-[var(--accent)]">
                      {l(PROFILE.roleHeadline)} · {PROFILE.location}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      {PROFILE.email && <span>{PROFILE.email}</span>}
                      {PROFILE.phone && <span>· {PROFILE.phone}</span>}
                      <span>· github.com/Syakigrodan</span>
                      {PROFILE.linkedin && (
                        <>
                          <span>·</span>
                          <a
                            href={PROFILE.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[var(--accent)] hover:underline"
                          >
                            linkedin.com/in/syakirana-aurieli-pasa
                          </a>
                        </>
                      )}
                    </div>
                  </header>

                  <section>
                    <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                      {t('cvProfile')}
                    </h3>
                    <p className="mt-2 leading-relaxed text-[var(--ink-secondary)]">
                      {l(PROFILE.subHeadline)}
                    </p>
                    <p className="mt-2 leading-relaxed text-[var(--ink-secondary)]">
                      {t('aboutP1')}
                    </p>
                  </section>

                  <section>
                    <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                      {t('cvExperience')}
                    </h3>
                    <div className="mt-3 space-y-5">
                      {RESUME_EXPERIENCES.map((e) => (
                        <div key={e.id} className="border-l-2 border-[var(--rule-strong)] pl-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                            <span className="font-semibold text-[var(--ink)]">
                              {e.company} — {l(e.role)}
                            </span>
                            <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]">
                              {l(e.period)}
                            </span>
                          </div>
                          <div className="mt-0.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                            {l(e.location)}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {l(e.summary)}
                          </p>
                          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {e.highlights.map((h) => (
                              <li key={h.id}>{l(h)}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                      {t('cvFlagship')}
                    </h3>
                    <div className="mt-3 space-y-4">
                      {FEATURED_PROJECTS.map((p) => (
                        <div key={p.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                            <span className="font-semibold text-[var(--ink)]">
                              {p.title} <span className="font-mono-tech text-[var(--accent)]">({l(p.heroMetric)})</span>
                            </span>
                            <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                              {p.year} · {l(p.role)}
                            </span>
                          </div>
                          <div className="mt-0.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                            {p.stack.slice(0, 6).join(' · ')}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {l(p.summary)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="grid gap-4 border-t border-[var(--rule)] pt-5 sm:grid-cols-2">
                    <div>
                      <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                        {t('cvEducation')}
                      </h3>
                      <p className="mt-2 text-xs font-semibold">{PROFILE.education.institution}</p>
                      <p className="text-xs text-[var(--ink-secondary)]">
                        {l(PROFILE.education.faculty)} · {l(PROFILE.education.degree)} ({PROFILE.education.period})
                      </p>
                      <p className="text-xs text-[var(--ink-secondary)]">
                        {t('cgpaLabel')} {PROFILE.education.cgpa}
                      </p>
                      <p className="mt-2 text-[11px] leading-relaxed text-[var(--ink-muted)]">
                        {t('cvSecondaryEducation')}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                        {t('cvHonors')}
                      </h3>
                      <ul className="mt-2 space-y-1.5 text-xs text-[var(--ink-secondary)]">
                        {HONORS.map((h) => (
                          <li key={h.code}>
                            <strong>{l(h.title)}:</strong> {l(h.detail)}{' '}
                            {h.file && (
                              <a
                                href={h.file}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[var(--accent)] hover:underline"
                              >
                                [PDF]
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                </div>
              )}

              {view === 'pdf' && (
                <div className="flex flex-col gap-3">
                  <iframe
                    src={PROFILE.resumeUrl}
                    title={`${PROFILE.name} — ${t('resumePdfTab')}`}
                    className="h-[68vh] w-full border border-[var(--rule-strong)] bg-white"
                  />
                </div>
              )}

              {view === 'highlights' && (
                <div className="space-y-6">
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                      {t('dossierGlanceTag')}
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-bold">
                      {t('dossierGlanceHeading')}
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {PROJECTS.map((p) => (
                      <div
                        key={p.id}
                        className="border border-[var(--rule-strong)] bg-[var(--bg-elevated)] p-4"
                      >
                        <div className="flex items-baseline justify-between">
                          <span className="font-display text-base font-bold text-[var(--ink)]">
                            {p.title}
                          </span>
                          <span className="font-mono-tech text-sm font-medium text-[var(--accent)]">
                            {l(p.heroMetric)}
                          </span>
                        </div>
                        <p className="mt-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                          {l(p.heroMetricLabel)}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {p.metrics.slice(0, 2).map((m) => (
                            <span
                              key={m.label.id}
                              className="border border-[var(--rule)] bg-[var(--bg-panel)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-secondary)]"
                            >
                              {l(m.label)}: {l(m.value)}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule)] bg-[var(--bg-elevated)] px-5 py-3">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                {PROFILE.name} · {t('resumePdfTab')}
              </span>
              <div className="flex flex-wrap gap-2">
                <a
                  href={PROFILE.resumeUrl}
                  download="CV_Syakirana.pdf"
                  className="inline-flex items-center gap-1.5 border border-[var(--accent)] bg-[var(--accent)] px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--accent-ink)] hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" />
                  {t('downloadCv')}
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[var(--rule-strong)] px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {t('newTab')}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
