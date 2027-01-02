import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react'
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
  const [mobileOpen, setMobileOpen] = useState(false)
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

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const toggleSound = () => {
    const next = !soundOn
    setSoundOn(next)
    tactileSound.setEnabled(next)
  }

  const handleNavigate = (sectionId: string) => {
    tactileSound.playTick(840)
    onNavigate(sectionId)
    setMobileOpen(false)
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
            setMobileOpen(false)
          }}
          data-cursor="TOP"
          className="group flex items-center gap-3 text-left"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-[var(--rule-strong)] bg-[var(--bg-panel)] font-serif-editorial text-base italic transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
            {PROFILE.monogram}
          </span>
          <div className="hidden flex-col leading-none sm:flex">
            <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink)]">
              {PROFILE.name}
            </span>
            <span className="mt-0.5 flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--ink-muted)]">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--ok)]" />
              ID · {wibClock || '00:00:00'} WIB
            </span>
          </div>
        </button>

        {/* Center Editorial Navigation */}
        <nav ref={navRef} aria-label={t('navAria')} className="relative hidden items-center gap-1 xl:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el
                }}
                type="button"
                onClick={() => handleNavigate(item.id)}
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
          <button
            type="button"
            onClick={() => {
              tactileSound.playTick(720)
              setMobileOpen((v) => !v)
            }}
            aria-label={mobileOpen ? (lang === 'id' ? 'Tutup menu' : 'Close menu') : (lang === 'id' ? 'Buka menu' : 'Open menu')}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className={`inline-flex h-8 w-8 items-center justify-center border transition-colors xl:hidden ${
              mobileOpen
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--rule)] bg-[var(--bg-panel)] text-[var(--ink-muted)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]'
            }`}
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>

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

      {/* Mobile Navigation */}
      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-[var(--rule)] bg-[var(--bg)]/95 backdrop-blur-md transition-[max-height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] xl:hidden ${
          mobileOpen ? 'max-h-[28rem] opacity-100' : 'max-h-0 border-transparent opacity-0'
        }`}
      >
        <nav aria-label={t('navAria')} className="editorial-container py-3">
          <div className="grid gap-1 sm:grid-cols-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`group flex items-center gap-3 border px-3 py-3 text-left transition-colors duration-200 ${
                    isActive
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]'
                      : 'border-[var(--rule)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span className={`font-mono-tech text-[11px] tracking-[0.14em] ${isActive ? 'text-[var(--accent)]' : 'text-[var(--accent)]/70 group-hover:text-[var(--accent)]'}`}>
                    {item.num}
                  </span>
                  <span className="font-mono-tech text-[12px] uppercase tracking-[0.14em]">
                    {t(item.key)}
                  </span>
                  {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />}
                </button>
              )
            })}
          </div>
          <p className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-dim)]">
            {lang === 'id' ? 'Ketuk bagian untuk navigasi' : 'Tap a section to navigate'}
          </p>
        </nav>
      </div>
    </header>
  )
}
