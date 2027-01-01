import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Moon, Sun, Volume2, VolumeX } from 'lucide-react'
import { PROFILE } from '@/data/portfolioData'
import { tactileSound } from '@/lib/sound'
import { useLang } from '@/lib/lang'

interface TopBarProps {
  theme: 'ink' | 'paper'
  onToggleTheme: () => void
  onNavigate: (sectionId: string) => void
  activeSection: string
}

const NAV_ITEMS = [
  { id: 'hero', num: '00', key: 'navHome' as const },
  { id: 'about', num: '01', key: 'navAbout' as const },
  { id: 'lab', num: '02', key: 'navLab' as const },
  { id: 'portfolio', num: '03', key: 'navPortfolio' as const },
  { id: 'process', num: '04', key: 'navProcess' as const },
  { id: 'contact', num: '05', key: 'navContact' as const },
]

export function TopBar({
  theme,
  onToggleTheme,
  onNavigate,
  activeSection,
}: TopBarProps) {
  const { t, lang, setLang } = useLang()
  const [wibClock, setWibClock] = useState('')
  const [soundOn, setSoundOn] = useState(false)
  const navRef = useRef<HTMLElement | null>(null)
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false })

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

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const nav = navRef.current
      const activeEl = itemRefs.current[activeSection]
      if (!nav || !activeEl) return
      const navRect = nav.getBoundingClientRect()
      const rect = activeEl.getBoundingClientRect()
      // align underline to the text area (with horizontal padding)
      const inset = 10
      setIndicator({
        left: rect.left - navRect.left + inset,
        width: Math.max(0, rect.width - inset * 2),
        ready: true,
      })
    }
    updateIndicator()
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [activeSection, lang])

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
        <nav ref={navRef} aria-label={t('navAria')} className="relative hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el
                }}
                type="button"
                onClick={() => {
                  tactileSound.playTick(840)
                  onNavigate(item.id)
                }}
                className={`relative px-2.5 py-1.5 font-mono-tech text-[11px] tracking-[0.14em] transition-colors duration-300 ${
                  isActive
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span className="mr-1.5 text-[var(--accent)]">{item.num}</span>
                {t(item.key)}
              </button>
            )
          })}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 h-[2px] bg-[var(--accent)] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: indicator.width,
              transform: `translateX(${indicator.left}px)`,
              opacity: indicator.ready ? 1 : 0,
            }}
          />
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