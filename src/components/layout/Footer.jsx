import { FiArrowUp } from 'react-icons/fi'
import { profile } from '../../data/profile'
import { socials } from '../../data/socials'
import { useSmoothScroll } from '../../lib/SmoothScroll'

export default function Footer() {
  const api = useSmoothScroll()
  const toTop = () =>
    api?.scrollTo ? api.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative border-t border-line bg-bg">
      <div className="frame flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 font-display text-lg font-bold text-ink">
          <span className="text-accent">✳</span> {profile.brand}
          <span className="ml-2 text-sm font-normal text-ink-2">© {2026}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-2">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              data-cursor
              className="transition-colors hover:text-ink"
            >
              {s.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4 text-sm text-ink-2">
          <span className="hidden lg:inline">Built with React · Motion · Lenis</span>
          <button
            type="button"
            onClick={toTop}
            data-cursor
            className="group inline-flex items-center gap-2 text-ink transition-colors hover:text-accent"
          >
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-line transition-transform group-hover:-translate-y-1">
              <FiArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
