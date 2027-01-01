import type { ProjectCaseStudy } from '@/data/portfolioData'
import { PROJECTS } from '@/data/portfolioData'
import { useLang } from '@/lib/lang'
import { SelectedSystemsHorizontal } from './SelectedSystemsHorizontal'
import { ArchiveSpotlightTable } from './ArchiveSpotlightTable'
import { StackAndExperienceSection } from './StackAndExperienceSection'

interface PortfolioSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void
}

const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured)
const FEATURED_IDS = new Set(FEATURED_PROJECTS.map((p) => p.id))
const SHOWCASE_PROJECTS = [
  ...FEATURED_PROJECTS,
  ...PROJECTS.filter((p) => !FEATURED_IDS.has(p.id)),
]

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const { t } = useLang()

  return (
    <section id="portfolio" className="scroll-mt-16" aria-label={t('navPortfolio')}>
      {/* Featured projects */}
      <SelectedSystemsHorizontal projects={SHOWCASE_PROJECTS} onSelectProject={onSelectProject} />

      {/* Full archive table */}
      <ArchiveSpotlightTable projects={PROJECTS} onSelectProject={onSelectProject} />

      {/* Skills, experience, education, certificates */}
      <StackAndExperienceSection />
    </section>
  )
}