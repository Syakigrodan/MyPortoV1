import { useState } from 'react'
import { ArrowUpRight, Check, Copy, FileText } from 'lucide-react'
import { PROFILE } from '@/data/portfolioData'
import { tactileSound } from '@/lib/sound'
import { useLang } from '@/lib/lang'

interface ContactFooterProps {
  onOpenResume: () => void
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

const SOCIAL_LINKS = [
  { label: 'GITHUB', url: PROFILE.github },
  { label: 'LINKEDIN', url: PROFILE.linkedin },
  { label: 'LEETCODE', url: PROFILE.leetcode },
  { label: 'X / TWITTER', url: PROFILE.x },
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
    <footer id="contact" className="bg-[var(--bg-elevated)] py-20 md:py-28">
      <div className="editorial-container">
        <div className="border-b border-[var(--rule-strong)] pb-12">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            {t('contactTag')}
          </div>
          <h2 className="mt-4 pb-[0.14em] font-display text-[clamp(2.4rem,1.4rem+4.8vw,6.2rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
            {t('contactHeadingStart')} <span className="font-serif-editorial italic leading-[1.05] text-[var(--accent)]">{t('contactHeadingItalic')}</span>
          </h2>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            {PROFILE.email && (
              <button
                type="button"
                onClick={copyEmail}
                data-cursor="COPY"
                className="inline-flex items-center gap-3 border border-[var(--accent)] bg-[var(--accent)] px-6 py-4 font-mono-tech text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)] transition-transform hover:-translate-y-0.5"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? t('copiedEmail') : PROFILE.email}</span>
              </button>
            )}

            {PROFILE.github && (
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB ↗"
                className="inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-6 py-4 font-mono-tech text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)] transition-transform hover:-translate-y-0.5"
              >
                <span>{t('exploreGithub')}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}

            {PROFILE.linkedin && (
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="LINKEDIN ↗"
                className="inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-5 py-4 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink)] transition-transform hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn / Syakirana Aurieli Pasa</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                tactileSound.playClick()
                onOpenResume()
              }}
              data-cursor="DOSSIER"
              className="inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-5 py-4 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink)] transition-transform hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FileText className="h-4 w-4" />
              <span>{t('viewCvFooter')}</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 font-mono-tech text-xs text-[var(--ink-muted)]">
          <div className="flex flex-wrap gap-6">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN ↗"
                className="inline-flex items-center gap-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span>{PROFILE.location}</span>
            {PROFILE.phone && (
              <>
                <span>·</span>
                <span>{PROFILE.phone}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
