import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'

/**
 * A single row in the editorial project index. Big type, index number,
 * meta on the right, animated arrow. On touch (no floating preview) it
 * shows an inline thumbnail so the list still reads richly.
 */
export default function ProjectItem({ project, onEnter, dimmed = false }) {
  const { slug, index, title, category, year, cover } = project

  return (
    <li
      onPointerEnter={onEnter}
      className="group border-t border-line last:border-b"
    >
      <Link
        to={`/projects/${slug}`}
        data-cursor
        data-cursor-text="view"
        aria-label={`${title} — ${category}, ${year}`}
        className="relative flex items-center gap-4 py-6 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:gap-8 md:py-8"
        style={{ opacity: dimmed ? 0.32 : 1 }}
      >
        <span className="w-8 shrink-0 font-mono text-xs text-ink-2 md:w-12 md:text-sm">
          {index}
        </span>

        {/* mobile thumbnail (hidden once the floating preview takes over) */}
        <span className="grain relative aspect-[4/5] w-12 shrink-0 overflow-hidden rounded-md md:hidden">
          <img
            src={cover}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="display text-[clamp(1.6rem,7vw,5rem)] leading-[0.95] tracking-tighter transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:translate-x-4">
            {title}
          </h3>
          <span className="mt-1 block text-sm text-ink-2 md:hidden">
            {category} · {year}
          </span>
        </div>

        <div className="hidden shrink-0 flex-col items-end text-right md:flex">
          <span className="text-sm text-ink-2">{category}</span>
          <span className="text-sm text-ink-2">{year}</span>
        </div>

        <FiArrowUpRight className="shrink-0 text-xl text-ink-2 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:text-3xl md:group-hover:rotate-45 md:group-hover:text-accent" />
      </Link>
    </li>
  )
}
