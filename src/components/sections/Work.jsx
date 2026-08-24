import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import { projects } from '../../data/projects'
import SectionHeading from '../ui/SectionHeading'
import ProjectList from '../work/ProjectList'

export default function Work() {
  return (
    <section id="work" className="frame scroll-mt-24 py-24 md:py-36">
      <SectionHeading
        eyebrow="Selected Work"
        title="Things I've built"
        index={`(${String(projects.length).padStart(2, '0')})`}
        className="mb-10 md:mb-16"
      />

      <ProjectList projects={projects} />

      <div className="mt-10 flex items-center justify-between gap-4 text-sm text-ink-2">
        <p className="max-w-sm">
          A selection of recent work across web, mobile and platform
          engineering. More available on request.
        </p>
        <Link
          to="/projects/devishub"
          data-cursor
          className="group inline-flex shrink-0 items-center gap-2 text-ink transition-colors hover:text-accent"
        >
          Open case studies
          <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </section>
  )
}
