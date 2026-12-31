import { TECH } from '../data/techIcons'
import { Zoomable } from './Lightbox'
import { ArrowUpRight } from 'lucide-react'
import { EXPERIENCES, HONORS, PROFILE, SKILL_GROUPS } from '@/data/portfolioData'
import { useLang } from '@/lib/lang'

export function StackAndExperienceSection() {
  const { t, l } = useLang()

  return (
    <section id="experience" className="border-b border-[var(--rule)] bg-[var(--bg)] py-20 md:py-28">
      <div className="editorial-container space-y-24">
        {/* Stack Keahlian */}
        <div id="stack">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
                {t('stackTag')}
              </div>
              <h2 className="mt-2 pb-[0.06em] font-display text-[clamp(1.9rem,1.2rem+2.8vw,3.5rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
                {t('stackHeadingStart')}{' '}
                <em className="font-serif-editorial font-normal lowercase italic text-[var(--ink-muted)]">
                  {t('stackHeadingItalic')}
                </em>
              </h2>
            </div>
            <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
              {t('stackSubtitle')}
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {SKILL_GROUPS.map((group, idx) => {
              const wide = idx === SKILL_GROUPS.length - 1
              return (
                <div
                  key={group.id}
                  data-reveal
                  className={`border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-5 transition-colors hover:border-[var(--accent)] sm:p-6 ${
                    wide ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-tech text-[11px] text-[var(--accent)]">
                        {group.code}
                      </span>
                      <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                        {l(group.title)}
                      </h3>
                    </div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      {String(group.items.length).padStart(2, '0')} {t('techCount')}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[var(--ink-muted)]">{l(group.note)}</p>
                  <ul className="mt-5 flex flex-wrap justify-center gap-2">
                    {group.items.map((name) => {
                      const icon = TECH.find((tech) => tech.name === name)
                      return (
                        <li
                          key={name}
                          className={`flex min-h-[92px] flex-col items-center justify-center gap-2 border border-[var(--rule)] bg-[var(--bg-elevated)] px-2 py-3.5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] ${
                            wide
                              ? 'w-[calc(50%-0.25rem)] sm:w-[calc(33.333%-0.34rem)] lg:w-[calc(25%-0.375rem)] xl:w-[calc(16.666%-0.42rem)]'
                              : 'w-[calc(50%-0.25rem)] sm:w-[calc(33.333%-0.34rem)] lg:w-[calc(25%-0.375rem)]'
                          }`}
                        >
                          {icon ? (
                            <svg
                              viewBox="0 0 24 24"
                              className="h-7 w-7 fill-[var(--accent)]"
                              aria-hidden="true"
                            >
                              <path d={icon.path} />
                            </svg>
                          ) : (
                            <span className="flex h-7 items-center font-mono-tech text-lg text-[var(--accent)]" aria-hidden="true">
                              ✦
                            </span>
                          )}
                          <span className="text-xs font-medium text-[var(--ink-secondary)]">
                            {name}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>

        {/* Experience & Education Ledger */}
        <div>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
                {t('expTag')}
              </div>
              <h2 className="mt-2 pb-[0.06em] font-display text-[clamp(1.9rem,1.2rem+2.8vw,3.5rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
                {t('expHeadingStart')}{' '}
                <em className="font-serif-editorial font-normal lowercase italic text-[var(--ink-muted)]">
                  {t('expHeadingItalic')}
                </em>
              </h2>
            </div>
          </div>

          <div className="divide-y divide-[var(--rule-strong)] border-y border-[var(--rule-strong)]">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} data-reveal className="grid grid-cols-12 gap-6 py-8">
                <div className="col-span-12 md:col-span-4">
                  <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                    {l(exp.period)}
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <h3 className="font-display text-2xl font-bold text-[var(--ink)]">
                      {exp.company}
                    </h3>
                    {exp.url && (
                      <a
                        href={exp.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${t('visitCompany')} ${exp.company}`}
                        className="text-[var(--ink-muted)] hover:text-[var(--accent)]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <div className="mt-1 font-mono-tech text-xs text-[var(--ink-secondary)]">
                    {l(exp.role)}
                  </div>
                  <div className="mt-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    {l(exp.location)}
                  </div>
                </div>

                <div className="col-span-12 space-y-4 md:col-span-8">
                  <p className="text-sm leading-relaxed text-[var(--ink)] md:text-base">
                    {l(exp.summary)}
                  </p>
                  {exp.photos && exp.photos.length > 0 && (
                    <div className="mb-4 grid grid-cols-3 gap-2">
                      {exp.photos.map((src, i) => (
                        <Zoomable
                          key={src}
                          src={src}
                          caption={`${t('internshipPhotoCaption')} ${exp.company} (${l(exp.period)}), ${i + 1}`}
                          className="aspect-[4/3] object-cover"
                        />
                      ))}
                    </div>
                  )}
                  <ul className="space-y-2">
                    {exp.highlights.map((h) => (
                      <li
                        key={h.id}
                        className="flex gap-3 text-sm leading-relaxed text-[var(--ink-secondary)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" />
                        <span>{l(h)}</span>
                      </li>
                    ))}
                  </ul>
                  {exp.stack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--rule)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Education & Certificates */}
          <div className="mt-10 space-y-6">
            <div className="border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
                    {t('educationLabel')}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[var(--ink)]">
                    {PROFILE.education.institution}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    {l(PROFILE.education.faculty)} · {l(PROFILE.education.degree)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 font-mono-tech text-xs text-[var(--ink-muted)]">
                  <span>{PROFILE.education.period}</span>
                  <span className="text-[var(--ink)]">{t('gpaShort')}: {PROFILE.education.cgpa}</span>
                </div>
              </div>
              <p className="mt-4 border-t border-[var(--rule)] pt-3 text-xs text-[var(--ink-muted)]">
                {t('secondaryEducation')}
              </p>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                {t('honorsHeading')} ({String(HONORS.length).padStart(2, '0')})
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                {t('honorsHint')}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {HONORS.map((h) => (
                <article
                  key={h.code}
                  data-reveal
                  className="flex flex-col border border-[var(--rule)] bg-[var(--bg-elevated)] p-4 transition-colors hover:border-[var(--accent)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono-tech text-[10px] text-[var(--accent)]">{h.code}</span>
                    <span className="text-right font-mono-tech text-[9px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                      {l(h.category)}
                    </span>
                  </div>

                  {h.image ? (
                    <div className="mt-3 bg-white p-1.5">
                      <Zoomable src={h.image} caption={l(h.title)} className="h-40 object-contain" />
                    </div>
                  ) : (
                    <div className="mt-3 flex h-40 flex-col items-center justify-center gap-2 border border-[var(--rule)] bg-[var(--bg-panel)] text-center">
                      <span className="font-serif-editorial text-4xl italic text-[var(--accent)]">✦</span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                        {t('noDocument')}
                      </span>
                    </div>
                  )}

                  <h4 className="mt-3 font-display text-sm font-bold leading-snug text-[var(--ink)]">
                    {l(h.title)}
                  </h4>
                  <p className="mt-2 text-[11px] leading-relaxed text-[var(--ink-muted)]">{l(h.detail)}</p>
                  {h.file && (
                    <a
                      href={h.file}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="PDF ↗"
                      className="mt-3 inline-flex items-center gap-1 self-start font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--accent)] hover:underline"
                    >
                      {t('viewPdf')}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
