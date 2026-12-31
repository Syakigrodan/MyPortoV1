import { PROFILE } from '@/data/portfolioData'
import { useLang } from '@/lib/lang'
import type { UIStringKey } from '@/data/i18n'

const FACT_KEYS: { label: UIStringKey; value: UIStringKey }[] = [
  { label: 'factCollege', value: 'factCollegeValue' },
  { label: 'factFocus', value: 'factFocusValue' },
  { label: 'factInternships', value: 'factInternshipsValue' },
  { label: 'factOrganization', value: 'factOrganizationValue' },
  { label: 'factProjects', value: 'factProjectsValue' },
  { label: 'factLanguages', value: 'factLanguagesValue' },
]

export function AboutSection() {
  const { t } = useLang()

  return (
    <section id="about" className="relative border-t border-[var(--rule)] px-4 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-2">
        <div data-reveal>
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">{t('aboutLabel')}</div>
          <h2 className="mt-3 pb-[0.06em] font-display text-4xl font-bold uppercase leading-[1.15] text-[var(--ink)]">
            {t('aboutHeadingStart')} <span className="font-serif-editorial italic normal-case text-[var(--accent)]">{t('aboutHeadingName')}</span>
          </h2>
          <p className="mt-6 leading-relaxed text-[var(--ink-muted)]">
            {t('aboutP1')}
          </p>
          <p className="mt-4 leading-relaxed text-[var(--ink-muted)]">
            {t('aboutP2')}
          </p>
          <p className="mt-4 leading-relaxed text-[var(--ink-muted)]">
            {t('aboutP3')}
          </p>
          <p className="mt-4 leading-relaxed text-[var(--ink-muted)]">
            {t('aboutP4')}
          </p>
          <p className="mt-4 leading-relaxed text-[var(--ink-muted)]">
            {t('aboutP5')}{' '}
            {PROFILE.linkedin ? (
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--accent)] underline decoration-[var(--rule-strong)] underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
              >
                LinkedIn
              </a>
            ) : (
              'LinkedIn'
            )}
            .
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:gap-4">
          <dl className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {FACT_KEYS.map(({ label, value }) => (
              <div key={label} data-reveal className="border border-[var(--rule)] bg-[var(--bg-elevated)] p-5 transition-all hover:-translate-y-1 hover:border-[var(--accent)]">
                <dt className="font-mono-tech text-[11px] uppercase text-[var(--accent)]">{t(label)}</dt>
                <dd className="mt-2 text-sm text-[var(--ink)]">{t(value)}</dd>
              </div>
            ))}
          </dl>

          <aside
            data-reveal
            className="relative flex flex-1 flex-col justify-between overflow-hidden border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-6 sm:p-8"
          >
            <span
              className="pointer-events-none absolute -right-3 -top-16 select-none font-serif-editorial text-[11rem] leading-none text-[var(--accent)] opacity-[0.14]"
              aria-hidden="true"
            >
              “
            </span>

            <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
              {t('aboutQuoteTag')}
            </div>

            <blockquote className="relative my-6 flex flex-1 items-center">
              <p className="font-serif-editorial text-2xl italic leading-[1.35] text-[var(--ink)] sm:text-[1.9rem]">
                {t('aboutQuote')}
              </p>
            </blockquote>

            <div className="flex items-center justify-between border-t border-[var(--rule)] pt-4 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              <span>— {PROFILE.name}</span>
              <span>2026</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
