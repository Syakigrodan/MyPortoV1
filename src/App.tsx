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
import { PortfolioSection } from './components/PortfolioSection'
import { EngineeringLabSection } from './components/EngineeringLabSection'
import { ProcessSection } from './components/ProcessSection'
import { ContactFooter } from './components/ContactFooter'
import { ProjectInspectorDrawer } from './components/ProjectInspectorDrawer'
import { DossierModal, type CvView } from './components/DossierModal'
import { BackToTop } from './components/BackToTop'

gsap.registerPlugin(ScrollTrigger)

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
  const [resumeOpen, setResumeOpen] = useState(false)
  const [resumeView, setResumeView] = useState<CvView>('cv')
  const [activeSection, setActiveSection] = useState('hero')
  const [scrollPct, setScrollPct] = useState(0)
  const lenisRef = useRef<Lenis | null>(null)

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true)
  }, [])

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

  useEffect(() => {
    const locked = Boolean(selectedProject || resumeOpen)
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
  }, [selectedProject, resumeOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null)
        setResumeOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const ids = ['hero', 'about', 'lab', 'portfolio', 'process', 'contact']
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
        onNavigate={scrollToSection}
        activeSection={activeSection}
      />

      <main>
        <HeroSection
          theme={theme}
          ready={preloaderDone}
          onExploreWork={() => scrollToSection('portfolio')}
          onOpenCv={() => openResume('cv')}
        />

        <AboutSection />

        <EngineeringLabSection />

        <PortfolioSection onSelectProject={setSelectedProject} />

        <ProcessSection />

        <ContactFooter onOpenResume={openResume} />
      </main>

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

      <DossierModal
        open={resumeOpen}
        initialView={resumeView}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  )
}

export default App
