import { useEffect, useState } from 'react'
import { Command, Moon, Sun, Volume2, VolumeX } from 'lucide-react'
import { PROFILE } from '@/data/portfolioData'
import { tactileSound } from '@/lib/sound'
import { useLang } from '@/lib/lang'

interface TopBarProps {
  theme: 'ink' | 'paper'
  onToggleTheme: () => void
  onOpenPalette: () => void
  onNavigate: (sectionId: string) => void
  activeSection: string
}

const NAV_ITEMS = [
  { id: 'about', num: '01', key: 'navAbout' as const },
  { id: 'work', num: '02', key: 'navWork' as const },
  { id: 'archive', num: '03', key: 'navArchive' as const },
  { id: 'lab', num: '04', key: 'navLab' as const },
  { id: 'experience', num: '05', key: 'navExperience' as const },
  { id: 'contact', num: '06', key: 'navContact' as const },
]

export function TopBar({
  theme,
  onToggleTheme,
  onOpenPalette,
  onNavigate,
  activeSection,
}: TopBarProps) {
  const { t, lang, setLang } = useLang()
  const [wibClock, setWibClock] = useState('')
  const [soundOn, setSoundOn] = useState(false)

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
        setWibClock(formatted)
      } catch {
        setWibClock('WIB LIVE')
      }
    }
    updateClock()
    const id = window.setInterval(updateClock, 1000)
    return () => window.clearInterval(id)
  }, [])

  const toggleSound = () => {
    const next = !soundOn
    setSoundOn(next)
    tactileSound.setEnabled(next)
  }

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-[var(--rule)] bg-[var(--bg-glass)] backdrop-blur-md">
      <div className="editorial-container flex h-14 items-center justify-between gap-3">
        {/* Left Identity & Live Telemetry */}
        <button
          type="button"
          onClick={() => {
            tactileSound.playTick()
            onNavigate('hero')
          }}
          data-cursor="TOP"
          className="flex items-center gap-3 text-left group"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-[var(--rule-strong)] bg-[var(--bg-panel)] font-serif-editorial italic text-base transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
            {PROFILE.monogram}
          </span>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink)]">
              {PROFILE.name}
            </span>
            <span className="mt-0.5 flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--ink-muted)]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--ok)] animate-pulse" />
              ID · {wibClock || '00:00:00'} WIB
            </span>
          </div>
        </button>

        {/* Center Editorial Navigation */}
        <nav aria-label={t('navAria')} className="hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  tactileSound.playTick(840)
                  onNavigate(item.id)
                }}
                className={`relative px-2.5 py-1.5 font-mono-tech text-[11px] tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span className="mr-1.5 text-[var(--accent)]">{item.num}</span>
                {t(item.key)}
                {isActive && (
                  <span className="absolute inset-x-2.5 -bottom-[1px] h-[2px] bg-[var(--accent)]" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Language Switch */}
          <div
            role="group"
            aria-label={t('langAria')}
            data-lang-switch
            className="flex items-center border border-[var(--rule-strong)] bg-[var(--bg-panel)]"
          >
            {(['id', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  tactileSound.playTick(760)
                  setLang(code)
                }}
                aria-pressed={lang === code}
                aria-label={code === 'id' ? t('langIndonesian') : t('langEnglish')}
                className={`px-2 py-1.5 font-mono-tech text-[10px] font-medium uppercase tracking-[0.1em] transition-colors ${
                  lang === code
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              tactileSound.playClick()
              onOpenPalette()
            }}
            data-cursor="CMD"
            className="inline-flex items-center gap-1.5 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
            aria-label={t('openPaletteAria')}
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span className="hidden md:inline">K</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? t('muteAudioAria') : t('enableAudioAria')}
            title={soundOn ? t('audioOnTitle') : t('enableAudioTitle')}
            className={`inline-flex h-8 w-8 items-center justify-center border transition-colors ${
              soundOn
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--rule)] bg-[var(--bg-panel)] text-[var(--ink-muted)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]'
            }`}
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => {
              tactileSound.playClick(600)
              onToggleTheme()
            }}
            aria-label={theme === 'ink' ? t('switchPaperAria') : t('switchInkAria')}
            title={theme === 'ink' ? t('paperTitle') : t('inkTitle')}
            className="inline-flex h-8 w-8 items-center justify-center border border-[var(--rule)] bg-[var(--bg-panel)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {theme === 'ink' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </header>
  )
}
