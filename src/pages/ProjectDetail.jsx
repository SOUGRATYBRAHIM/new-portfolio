import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
} from 'react-icons/fi'
import Page from '../components/layout/Page'
import { RevealText, RevealLines } from '../components/ui/Reveal'
import RevealImage from '../components/ui/RevealImage'
import NextProject from '../components/work/NextProject'
import { getProject, getAdjacent } from '../data/projects'
import { ease, inView } from '../lib/motion'
import { usePrefersReducedMotion } from '../lib/hooks'
import { useSmoothScroll } from '../lib/SmoothScroll'

/* hex "#6366f1" → "99 102 241" so it can drive the --accent token locally */
function hexChannels(hex) {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const n = parseInt(full, 16)
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`
}

/* Small in-view fade-up helper local to the case study */
function FadeUp({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const reduce = usePrefersReducedMotion()
  const M = motion[Tag]
  return (
    <M
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.8, ease: ease.expo, delay }}
      className={className}
    >
      {children}
    </M>
  )
}

function Label({ children }) {
  return (
    <p className="eyebrow mb-6 flex items-center gap-3">
      <span className="inline-block h-px w-8 bg-accent" />
      {children}
    </p>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  const { next } = getAdjacent(slug)
  const api = useSmoothScroll()

  // Start each case study at the top when the slug changes.
  useEffect(() => {
    if (api?.scrollTo) api.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [slug, api])

  if (!project) {
    return (
      <Page>
        <section className="frame flex min-h-[70vh] flex-col items-center justify-center text-center">
          <p className="eyebrow mb-4">404</p>
          <h1 className="display text-5xl md:text-7xl">Project not found</h1>
          <Link
            to="/"
            data-cursor
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 transition-colors hover:border-accent hover:text-accent"
          >
            <FiArrowLeft /> Back home
          </Link>
        </section>
      </Page>
    )
  }

  const {
    index,
    title,
    category,
    role,
    year,
    accent,
    cover,
    intro,
    problem,
    solution,
    features,
    process,
    challenges,
    architecture,
    results,
    tags,
    gallery,
    links,
  } = project

  const meta = [
    { k: 'Role', v: role },
    { k: 'Year', v: year },
    { k: 'Category', v: category },
    { k: 'Stack', v: tags.join(' · ') },
  ]

  return (
    <Page>
      {/* Per-project accent branding scoped to the article */}
      <article style={{ '--accent': hexChannels(accent) }}>
        {/* ── Header ─────────────────────────────────────────── */}
        <header className="frame pt-32 md:pt-40">
          <div className="mb-10 flex items-center justify-between gap-4">
            <Link
              to="/"
              state={{ scrollTo: 'work' }}
              data-cursor
              className="group inline-flex items-center gap-2 text-sm text-ink-2 transition-colors hover:text-ink"
            >
              <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />
              Index
            </Link>
            <span className="font-mono text-sm text-ink-2">{index} / 04</span>
          </div>

          <RevealLines
            as="h1"
            lines={[title]}
            className="display text-[clamp(3rem,15vw,13rem)] font-bold leading-[0.85] tracking-tighter"
          />

          <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-8">
            <RevealText
              as="p"
              text={intro}
              className="max-w-2xl text-xl leading-relaxed text-ink-2 md:col-span-7 md:text-2xl"
            />

            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 md:col-span-5 md:grid-cols-2">
              {meta.map((m, i) => (
                <FadeUp key={m.k} delay={i * 0.06}>
                  <dt className="eyebrow mb-1.5">{m.k}</dt>
                  <dd className="text-sm md:text-base">{m.v}</dd>
                </FadeUp>
              ))}
            </dl>
          </div>

          {(links.live || links.github) && (
            <FadeUp className="mt-10 flex flex-wrap gap-3" delay={0.15}>
              {links.live && (
                <a
                  href={links.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink"
                >
                  <FiExternalLink /> Visit live
                  <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
              {links.github && (
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  <FiGithub /> Source
                </a>
              )}
            </FadeUp>
          )}
        </header>

        {/* ── Main visual ────────────────────────────────────── */}
        <div className="frame relative mt-14 md:mt-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-[10%] -top-10 bottom-10 rounded-full bg-accent/20 blur-[120px]"
          />
          <RevealImage
            src={cover}
            alt={`${title} — cover`}
            priority
            parallax
            rounded="rounded-2xl md:rounded-[2rem]"
            className="relative aspect-[16/10] w-full md:aspect-[16/9]"
          />
        </div>

        {/* ── Problem / Solution ─────────────────────────────── */}
        <section className="frame py-24 md:py-36">
          <div className="grid gap-14 md:grid-cols-2 md:gap-20">
            <div>
              <Label>The problem</Label>
              <RevealText
                text={problem}
                className="text-2xl leading-snug tracking-tight md:text-3xl"
              />
            </div>
            <div>
              <Label>The solution</Label>
              <RevealText
                text={solution}
                className="text-2xl leading-snug tracking-tight md:text-3xl"
              />
            </div>
          </div>
        </section>

        {/* ── Features ───────────────────────────────────────── */}
        <section className="frame py-16 md:py-24">
          <Label>What it does</Label>
          <ol className="mt-4 border-t border-line">
            {features.map((f, i) => (
              <FadeUp
                as="li"
                key={f}
                delay={i * 0.05}
                className="flex items-start gap-5 border-b border-line py-6 md:gap-10 md:py-8"
              >
                <span className="font-mono text-sm text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="max-w-3xl text-lg md:text-2xl">{f}</p>
              </FadeUp>
            ))}
          </ol>
        </section>

        {/* ── First gallery image (full-bleed-ish) ───────────── */}
        {gallery[0] && (
          <div className="frame py-8 md:py-12">
            <RevealImage
              src={gallery[0]}
              alt={`${title} — detail`}
              parallax
              className="aspect-[16/10] w-full md:aspect-[2/1]"
            />
          </div>
        )}

        {/* ── Process ────────────────────────────────────────── */}
        <section className="frame py-24 md:py-36">
          <Label>How it was built</Label>
          <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <FadeUp
                key={step.title}
                delay={i * 0.08}
                className="flex flex-col gap-4 bg-bg p-7 md:p-8"
              >
                <span className="font-mono text-sm text-ink-2">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xl md:text-2xl">{step.title}</h3>
                <p className="text-ink-2">{step.desc}</p>
              </FadeUp>
            ))}
          </div>
        </section>

        {/* ── Challenges + Architecture ──────────────────────── */}
        <section className="frame grid gap-16 py-16 md:grid-cols-2 md:gap-20 md:py-24">
          <div>
            <Label>Challenges</Label>
            <ul className="space-y-6">
              {challenges.map((c, i) => (
                <FadeUp
                  as="li"
                  key={c}
                  delay={i * 0.06}
                  className="flex gap-4 border-b border-line pb-6"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                  <p className="text-lg text-ink-2">{c}</p>
                </FadeUp>
              ))}
            </ul>
          </div>
          <div>
            <Label>Technical architecture</Label>
            <ul className="font-mono text-sm">
              {architecture.map((a, i) => (
                <FadeUp
                  as="li"
                  key={a}
                  delay={i * 0.06}
                  className="flex items-start gap-4 border-b border-line py-4"
                >
                  <span className="text-accent">▸</span>
                  <span className="text-ink-2">{a}</span>
                </FadeUp>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Results ────────────────────────────────────────── */}
        <section className="frame py-24 md:py-32">
          <Label>Results &amp; impact</Label>
          <dl className="mt-6 grid gap-10 border-t border-line pt-12 md:grid-cols-3 md:gap-8">
            {results.map((r, i) => (
              <FadeUp key={r.label} delay={i * 0.1}>
                <dt className="display text-[clamp(3rem,8vw,6rem)] font-bold leading-none tracking-tighter text-accent">
                  {r.value}
                </dt>
                <dd className="mt-3 text-ink-2">{r.label}</dd>
              </FadeUp>
            ))}
          </dl>
        </section>

        {/* ── Remaining gallery ──────────────────────────────── */}
        {gallery.length > 1 && (
          <section className="frame pb-24 md:pb-36">
            <Label>Gallery</Label>
            <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
              {gallery.slice(1).map((g, i) => (
                <RevealImage
                  key={g}
                  src={g}
                  alt={`${title} — screen ${i + 2}`}
                  parallax
                  className="aspect-[4/3] w-full"
                />
              ))}
            </div>
          </section>
        )}
      </article>

      {/* ── Next project ─────────────────────────────────────── */}
      {next && <NextProject project={next} />}
    </Page>
  )
}
