import { useState } from 'react'
import { Check, Copy, FileText, MapPin } from 'lucide-react'
import { PROFILE } from '@/data/portfolioData'
import { tactileSound } from '@/lib/sound'
import { useLang } from '@/lib/lang'

interface ContactFooterProps {
  onOpenResume: () => void
}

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

function MailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6h16v12H4z" />
      <path d="m22 7-8.97 6.3a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

const SOCIAL_LINKS = [
  { label: 'GitHub', url: PROFILE.github, icon: GitHubIcon },
  { label: 'LinkedIn', url: PROFILE.linkedin, icon: LinkedInIcon },
].filter((link) => Boolean(link.url))

export function ContactFooter({ onOpenResume }: ContactFooterProps) {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    tactileSound.playClick()
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer id="contact" className="scroll-mt-16 bg-[var(--bg-elevated)] py-20 md:py-28">
      <div className="editorial-container">
        <div data-reveal className="border-b border-[var(--rule-strong)] pb-10">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            {t('contactTag')}
          </div>
          <h2 className="mt-4 pb-[0.14em] font-display text-[clamp(2.4rem,1.4rem+4.8vw,6.2rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
            {t('contactHeadingStart')}{' '}
            <span className="font-serif-editorial italic leading-[1.05] text-[var(--accent)]">
              {t('contactHeadingItalic')}
            </span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] md:text-lg">
            {t('contactIntro')}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div data-reveal className="lg:col-span-7 border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-6 md:p-8">
            <div className="inline-flex items-center gap-2 border border-[var(--rule)] bg-[var(--bg-elevated)] px-3 py-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink)]">
              <span className="inline-block h-2 w-2 bg-[var(--accent)]" aria-hidden="true" />
              {t('contactAvailability')}
            </div>

            <div className="mt-8">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {t('contactEmailLabel')}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  data-cursor="EMAIL"
                  className="inline-flex items-center gap-3 font-display text-[clamp(1.2rem,1rem+1.2vw,2rem)] font-semibold text-[var(--ink)] underline decoration-[var(--rule-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <MailIcon className="h-5 w-5 text-[var(--accent)]" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="COPY"
                  className="inline-flex min-h-10 items-center gap-2 border border-[var(--rule)] bg-[var(--bg-elevated)] px-3 py-2 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  aria-label={t('copyEmail')}
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[var(--accent)]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? t('copiedEmail') : t('copyEmail')}</span>
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                data-cursor="EMAIL"
                className="inline-flex min-h-12 items-center gap-3 border border-[var(--accent)] bg-[var(--accent)] px-6 py-3 font-mono-tech text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <MailIcon className="h-4 w-4" />
                <span>{t('contactEmailLabel')}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  tactileSound.playClick()
                  onOpenResume()
                }}
                data-cursor="OPEN"
                className="inline-flex min-h-12 items-center gap-2 border border-[var(--rule-strong)] bg-[var(--bg-elevated)] px-5 py-3 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink)] transition-transform hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <FileText className="h-4 w-4" />
                <span>{t('viewCvFooter')}</span>
              </button>
            </div>
          </div>

          <div data-reveal className="lg:col-span-5 border border-[var(--rule)] bg-[var(--bg-panel)] p-6 md:p-8">
            <div className="space-y-6">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {t('contactLocationLabel')}
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm text-[var(--ink)]">
                  <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{t('contactLocationValue')}</span>
                </div>
              </div>

              <div className="border-t border-[var(--rule)] pt-6">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {t('contactSocialLabel')}
                </div>
                <div className="mt-3 flex flex-wrap gap-3">
                  {SOCIAL_LINKS.map((link) => {
                    const Icon = link.icon
                    return (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={link.label}
                        data-cursor="OPEN"
                        className="inline-flex min-h-11 items-center gap-2 border border-[var(--rule)] bg-[var(--bg-elevated)] px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      >
                        <Icon className="h-4 w-4" />
                        <span>{link.label}</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--rule)] pt-6 font-mono-tech text-xs text-[var(--ink-muted)]">
          <div className="flex items-center gap-4 text-[11px]">
            <span>{PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
          </div>
          <div className="text-[11px]">© {new Date().getFullYear()}</div>
        </div>
      </div>
    </footer>
  )
}