import { AboutSection } from './components/AboutSection'
import { useReveal } from './lib/useReveal'
import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROJECTS, type ProjectCaseStudy } from '@/data/portfolioData'
import { Preloader } from './components/Preloader'
import { MagneticCursor } from './components/MagneticCursor'
import { TopBar } from './components/TopBar'
import { HeroSection } from './components/HeroSection'
import { SelectedSystemsHorizontal } from './components/SelectedSystemsHorizontal'
import { ArchiveSpotlightTable } from './components/ArchiveSpotlightTable'
import { EngineeringLabSection } from './components/EngineeringLabSection'
import { StackAndExperienceSection } from './components/StackAndExperienceSection'
import { ContactFooter } from './components/ContactFooter'
import { ProjectInspectorDrawer } from './components/ProjectInspectorDrawer'
import { CommandPaletteModal } from './components/CommandPaletteModal'
import { DossierModal, type CvView } from './components/DossierModal'
import { BackToTop } from './components/BackToTop'

gsap.registerPlugin(ScrollTrigger)

const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured)

export function App() {
  useReveal()
  const [theme, setTheme] = useState<'ink' | 'paper'>(() => {
    if (typeof document !== 'undefined') {
      const attr = document.documentElement.getAttribute('data-theme')
      if (attr === 'paper' || attr === 'ink') return attr
    }
    return 'ink'
  })
  const [preloaderDone, setPreloaderDone] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [resumeView, setResumeView] = useState<CvView>('cv')
  const [activeSection, setActiveSection] = useState('hero')
  const [scrollPct, setScrollPct] = useState(0)
  const lenisRef = useRef<Lenis | null>(null)

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true)
  }, [])

  // Theme persistence
  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'ink' ? 'paper' : 'ink'
      document.documentElement.setAttribute('data-theme', next)
      try {
        localStorage.setItem('syaki-theme', next)
      } catch {
        // ignore storage errors
      }
      return next
    })
  }, [])

  // Synchronized Lenis + GSAP ScrollTrigger engine
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    const onScroll = (e: Lenis) => {
      ScrollTrigger.update()
      const limit = e.limit || 1
      setScrollPct(Math.min(100, Math.max(0, Math.round((e.scroll / limit) * 100))))
    }

    lenis.on('scroll', onScroll)

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tickerFn)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tickerFn)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Pause background scroll and prevent double page scrollbar while overlay modal/drawer is open
  useEffect(() => {
    const locked = Boolean(selectedProject || paletteOpen || resumeOpen)
    if (locked) {
      lenisRef.current?.stop()
      document.documentElement.style.overflow = 'hidden'
    } else {
      document.documentElement.style.overflow = ''
      lenisRef.current?.start()
    }
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [selectedProject, paletteOpen, resumeOpen])

  // Global keyboard shortcuts (Cmd/Ctrl + K)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      } else if (e.key === 'Escape') {
        setPaletteOpen(false)
        setSelectedProject(null)
        setResumeOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Track active viewport section
  useEffect(() => {
    const ids = ['hero', 'work', 'archive', 'lab', 'experience', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px' },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -54 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const openResume = useCallback((view: CvView = 'cv') => {
    setResumeView(view)
    setResumeOpen(true)
  }, [])

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Preloader onComplete={handlePreloaderComplete} />
      <MagneticCursor />

      <TopBar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
        onNavigate={scrollToSection}
        activeSection={activeSection}
      />

      <main>
        <HeroSection
          theme={theme}
          ready={preloaderDone}
          onExploreWork={() => scrollToSection('work')}
          onOpenCv={() => openResume('cv')}
        />

        <AboutSection />

        <SelectedSystemsHorizontal
          projects={FEATURED_PROJECTS}
          onSelectProject={setSelectedProject}
        />

        <ArchiveSpotlightTable projects={PROJECTS} onSelectProject={setSelectedProject} />

        <EngineeringLabSection />

        <StackAndExperienceSection />
      </main>

      <ContactFooter onOpenResume={openResume} />

      {/* Bottom Scroll Progress Hairline */}
      <div
        className="no-print pointer-events-none fixed bottom-0 left-0 right-0 z-50 h-[2px] bg-[var(--rule)]"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[var(--accent)] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      <BackToTop onScrollTop={scrollToTop} />

      <ProjectInspectorDrawer
        project={selectedProject}
        allProjects={PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSwitchProject={setSelectedProject}
      />

      <CommandPaletteModal
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        projects={PROJECTS}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectProject={setSelectedProject}
        onNavigate={scrollToSection}
        onOpenResume={openResume}
      />

      <DossierModal
        open={resumeOpen}
        initialView={resumeView}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  )
}

export default App
