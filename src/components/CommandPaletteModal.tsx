import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, FileText, Globe, Moon, Search, Sun, X } from 'lucide-react'
import type { ProjectCaseStudy } from '@/data/portfolioData'
import type { CvView } from './DossierModal'
import { tactileSound } from '@/lib/sound'
import { useLang } from '@/lib/lang'

interface CommandPaletteModalProps {
  open: boolean
  onClose: () => void
  projects: ProjectCaseStudy[]
  theme: 'ink' | 'paper'
  onToggleTheme: () => void
  onSelectProject: (project: ProjectCaseStudy) => void
  onNavigate: (sectionId: string) => void
  onOpenResume: (view?: CvView) => void
}

export function CommandPaletteModal({
  open,
  onClose,
  projects,
  theme,
  onToggleTheme,
  onSelectProject,
  onNavigate,
  onOpenResume,
}: CommandPaletteModalProps) {
  const { t, l, lang, toggleLang } = useLang()
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (open) setQuery('')
  }, [open])

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return projects
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        l(p.subtitle).toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q)),
    )
  }, [projects, query, l])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[105] flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl border border-[var(--rule-strong)] bg-[var(--bg)] text-[var(--ink)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--rule)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--accent)]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('palettePlaceholder')}
                aria-label={t('paletteAria')}
                className="w-full bg-transparent font-mono-tech text-xs text-[var(--ink)] placeholder-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={t('paletteClose')}
                className="text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              data-lenis-prevent
              className="max-h-[58vh] overflow-y-auto overscroll-contain p-3 space-y-4"
            >
              <div>
                <div className="px-2 pb-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {t('quickActions')}
                </div>
                <div className="grid gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      tactileSound.playClick()
                      onToggleTheme()
                      onClose()
                    }}
                    className="flex items-center justify-between px-2.5 py-2 text-left font-mono-tech text-xs hover:bg-[var(--bg-panel)]"
                  >
                    <span className="flex items-center gap-2">
                      {theme === 'ink' ? <Sun className="h-3.5 w-3.5 text-[var(--accent)]" /> : <Moon className="h-3.5 w-3.5 text-[var(--accent)]" />}
                      {t('switchTheme')} ({theme === 'ink' ? t('paperTitle') : t('inkTitle')})
                    </span>
                    <span className="text-[10px] text-[var(--ink-muted)]">{t('themeTag')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      tactileSound.playClick()
                      toggleLang()
                      onClose()
                    }}
                    className="flex items-center justify-between px-2.5 py-2 text-left font-mono-tech text-xs hover:bg-[var(--bg-panel)]"
                  >
                    <span className="flex items-center gap-2">
                      <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {t('langAction')} ({lang === 'id' ? 'EN' : 'ID'})
                    </span>
                    <span className="text-[10px] text-[var(--ink-muted)]">{t('langActionTag')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      tactileSound.playClick()
                      onClose()
                      onOpenResume('cv')
                    }}
                    className="flex items-center justify-between px-2.5 py-2 text-left font-mono-tech text-xs hover:bg-[var(--bg-panel)]"
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {t('openCvAction')}
                    </span>
                    <span className="text-[10px] text-[var(--ink-muted)]">{t('cvPdfTag')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      tactileSound.playClick()
                      onClose()
                      onOpenResume('highlights')
                    }}
                    className="flex items-center justify-between px-2.5 py-2 text-left font-mono-tech text-xs hover:bg-[var(--bg-panel)]"
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {t('dossierAction')}
                    </span>
                    <span className="text-[10px] text-[var(--ink-muted)]">{t('dossierTag')}</span>
                  </button>

                  <div className="mt-1 flex flex-wrap gap-1.5 px-2">
                    {[
                      { id: 'about', label: t('cmdNavAbout') },
                      { id: 'work', label: t('cmdNavWork') },
                      { id: 'archive', label: t('cmdNavArchive') },
                      { id: 'lab', label: t('cmdNavLab') },
                      { id: 'experience', label: t('cmdNavExperience') },
                      { id: 'contact', label: t('cmdNavContact') },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          onClose()
                          onNavigate(s.id)
                        }}
                        className="border border-[var(--rule)] bg-[var(--bg-elevated)] px-2 py-1 font-mono-tech text-[10px] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="px-2 pb-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {t('inspectProjects')} ({filteredProjects.length})
                </div>
                <div className="space-y-1">
                  {filteredProjects.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        tactileSound.playClick()
                        onClose()
                        onSelectProject(p)
                      }}
                      className="flex w-full items-center justify-between px-2.5 py-2 text-left hover:bg-[var(--bg-panel)]"
                    >
                      <div>
                        <div className="font-mono-tech text-xs font-medium text-[var(--ink)]">
                          <span className="mr-2 text-[var(--accent)]">{p.index}</span>
                          {p.title}
                        </div>
                        <div className="mt-0.5 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                          {p.stack.slice(0, 4).join(' · ')}
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
