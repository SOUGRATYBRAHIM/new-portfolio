// ============================================================
//  PROJECTS — index + full case‑study content.
//  Posters/galleries are generated SVG placeholders; swap the
//  files in src/assets/projects (or the imports) for real images.
//  👉 Replace copy + links with your real project details.
// ============================================================
import devishub from '../assets/projects/devishub.svg'
import devishubA from '../assets/projects/devishub-a.svg'
import devishubB from '../assets/projects/devishub-b.svg'
import devishubC from '../assets/projects/devishub-c.svg'
import bourseagro from '../assets/projects/bourseagro.svg'
import bourseagroA from '../assets/projects/bourseagro-a.svg'
import bourseagroB from '../assets/projects/bourseagro-b.svg'
import bourseagroC from '../assets/projects/bourseagro-c.svg'
import saugra from '../assets/projects/saugra.svg'
import saugraA from '../assets/projects/saugra-a.svg'
import saugraB from '../assets/projects/saugra-b.svg'
import saugraC from '../assets/projects/saugra-c.svg'
import focuspace from '../assets/projects/focuspace.svg'
import focuspaceA from '../assets/projects/focuspace-a.svg'
import focuspaceB from '../assets/projects/focuspace-b.svg'
import focuspaceC from '../assets/projects/focuspace-c.svg'

export const projects = [
  {
    slug: 'devishub',
    index: '01',
    title: 'DevisHub',
    short: 'DevisHub CRM',
    category: 'CRM · SaaS Platform',
    role: 'Lead Frontend & Full‑Stack',
    year: '2024',
    accent: '#6366f1',
    cover: devishub,
    intro:
      'A multi‑tenant CRM and quoting platform that turns a messy sales pipeline into a single, fast, delightful workflow.',
    problem:
      'Sales teams were juggling spreadsheets, email threads and disconnected tools to build quotes (“devis”). Follow‑ups slipped, pricing drifted, and leadership had no real‑time view of the pipeline.',
    solution:
      'A unified platform where leads, clients, products and quotes live together. Quotes are generated from reusable catalogs, sent in a click, and tracked through their lifecycle — with dashboards that update live.',
    features: [
      'Drag‑and‑drop quote builder with reusable product catalogs',
      'Multi‑tenant workspaces with granular role‑based permissions',
      'Real‑time pipeline dashboards and revenue forecasting',
      'PDF generation and one‑click send with read/acceptance tracking',
      'Automated follow‑up reminders and activity timeline',
    ],
    process: [
      { title: 'Discovery', desc: 'Mapped the real sales workflow with three teams to find the friction points.' },
      { title: 'System design', desc: 'Modeled tenants, roles and the quote lifecycle; designed a component system first.' },
      { title: 'Build', desc: 'Shipped iteratively behind flags, dogfooding each module with a pilot customer.' },
      { title: 'Scale', desc: 'Added caching, background jobs and observability as usage grew.' },
    ],
    challenges: [
      'Designing a permission model flexible enough for agencies yet simple to reason about.',
      'Keeping dashboards real‑time without hammering the database — solved with cached projections.',
      'A quote builder that felt instant despite complex pricing rules.',
    ],
    architecture: [
      'React + TypeScript SPA with a design‑system‑driven component library',
      'Laravel API (multi‑tenant) with queued jobs for PDF + email',
      'MySQL with read projections cached in Redis',
      'Role‑based access control enforced on both client and server',
    ],
    results: [
      { value: '‑40%', label: 'Time to build a quote' },
      { value: '3×', label: 'Faster follow‑up cycle' },
      { value: '99.9%', label: 'Uptime in first year' },
    ],
    tags: ['React', 'TypeScript', 'Laravel', 'MySQL', 'Redis'],
    gallery: [devishubA, devishubB, devishubC],
    links: { live: 'https://example.com', github: 'https://github.com/' },
  },
  {
    slug: 'bourseagro',
    index: '02',
    title: 'BourseAgro',
    short: 'BourseAgro',
    category: 'Marketplace · Agritech',
    role: 'Full‑Stack Engineer',
    year: '2024',
    accent: '#10b981',
    cover: bourseagro,
    intro:
      'A digital commodities exchange connecting farmers, cooperatives and buyers with transparent, real‑time pricing.',
    problem:
      'Agricultural trade in the region ran on phone calls and opaque middlemen. Producers rarely saw fair market prices, and buyers couldn’t compare offers or trust supply.',
    solution:
      'A marketplace where verified sellers list produce, buyers place and negotiate offers, and everyone sees live price indices — with logistics and payments handled in‑platform.',
    features: [
      'Live commodity price indices with historical charts',
      'Verified seller profiles and produce listings with quality grades',
      'Offer / counter‑offer negotiation flow with notifications',
      'Logistics scheduling and in‑platform escrow payments',
      'Multilingual, low‑bandwidth‑friendly interface',
    ],
    process: [
      { title: 'Field research', desc: 'Interviewed cooperatives to understand trust, literacy and connectivity constraints.' },
      { title: 'MVP', desc: 'Launched listings + offers first to validate the two‑sided marketplace.' },
      { title: 'Trust layer', desc: 'Added verification, ratings and escrow to make deals safe.' },
      { title: 'Optimize', desc: 'Tuned for 2G/3G networks and cheap Android devices.' },
    ],
    challenges: [
      'Building trust between strangers trading high‑value goods.',
      'Performance on low‑end devices and unreliable networks.',
      'Real‑time pricing that stays accurate without overwhelming servers.',
    ],
    architecture: [
      'Next.js frontend with aggressive code‑splitting for low bandwidth',
      'Node.js + GraphQL API with subscription‑based price updates',
      'PostgreSQL for transactional data, Redis for the live price cache',
      'Event‑driven notifications (SMS + push) for offers',
    ],
    results: [
      { value: '2.5k+', label: 'Verified sellers onboarded' },
      { value: '+18%', label: 'Avg. price realized by producers' },
      { value: '<1.5s', label: 'First load on 3G' },
    ],
    tags: ['Next.js', 'Node.js', 'GraphQL', 'PostgreSQL', 'Redis'],
    gallery: [bourseagroA, bourseagroB, bourseagroC],
    links: { live: 'https://example.com', github: 'https://github.com/' },
  },
  {
    slug: 'saugra',
    index: '03',
    title: 'Saugra',
    short: 'Saugra Parfums',
    category: 'E‑commerce · Luxury',
    role: 'Creative Developer',
    year: '2023',
    accent: '#e11d48',
    cover: saugra,
    intro:
      'An immersive e‑commerce experience for a luxury perfume house — where the storytelling is as crafted as the scent.',
    problem:
      'Selling fragrance online is hard: you can’t smell a bottle. The brand needed a site that made people feel the scent through motion, imagery and words.',
    solution:
      'A cinematic storefront built around each fragrance’s story — scent notes revealed through scroll, art‑directed product pages, and a checkout that stays effortless.',
    features: [
      'Art‑directed fragrance stories with scroll‑driven scent‑note reveals',
      'Product configurator (size, engraving, gift wrap)',
      'Editorial lookbook with parallax imagery',
      'Fast, distraction‑free checkout',
      'Wishlist and subtle re‑engagement flows',
    ],
    process: [
      { title: 'Art direction', desc: 'Defined a cinematic visual language with the brand’s creative team.' },
      { title: 'Prototype motion', desc: 'Prototyped scroll and reveal interactions before committing to build.' },
      { title: 'Build', desc: 'Engineered the storytelling with performance budgets from day one.' },
      { title: 'Launch', desc: 'A/B tested the hero and PDP to balance art with conversion.' },
    ],
    challenges: [
      'Heavy imagery and motion without hurting load time or conversion.',
      'Keeping the checkout effortless while the rest of the site is expressive.',
      'Making motion feel luxurious, never gimmicky.',
    ],
    architecture: [
      'React storefront with route‑based code‑splitting and image optimization',
      'Headless commerce backend with a lightweight cart/checkout API',
      'Motion built on Framer Motion + GSAP with strict performance budgets',
      'Edge‑cached content for instant navigation',
    ],
    results: [
      { value: '+32%', label: 'Conversion vs. old site' },
      { value: '+55%', label: 'Avg. session duration' },
      { value: '95+', label: 'Lighthouse performance' },
    ],
    tags: ['React', 'Framer Motion', 'GSAP', 'Headless CMS'],
    gallery: [saugraA, saugraB, saugraC],
    links: { live: 'https://example.com', github: '' },
  },
  {
    slug: 'focuspace',
    index: '04',
    title: 'FocuSpace',
    short: 'FocuSpace',
    category: 'Mobile · Productivity',
    role: 'Mobile Developer & Designer',
    year: '2023',
    accent: '#8b5cf6',
    cover: focuspace,
    intro:
      'A mobile focus companion that blends deep‑work timers, ambient soundscapes and gentle analytics.',
    problem:
      'Focus apps are either too rigid or too noisy. People wanted something calm that helps them start — and keeps them in flow without nagging.',
    solution:
      'A beautifully quiet app: one tap to start a session, ambient scenes and sound, and reflective weekly insights instead of guilt‑driven streaks.',
    features: [
      'Flexible focus + break timers with flow detection',
      'Ambient soundscapes and animated scenes',
      'Gentle weekly insights and mood check‑ins',
      'Home‑screen widgets and offline‑first sync',
      'Haptics and micro‑animations tuned for calm',
    ],
    process: [
      { title: 'Concept', desc: 'Explored a “calm technology” approach — help, don’t nag.' },
      { title: 'Design', desc: 'Prototyped motion and haptics natively to nail the feel.' },
      { title: 'Build', desc: 'Shipped cross‑platform with an offline‑first data layer.' },
      { title: 'Refine', desc: 'Tuned animations and battery usage from real usage data.' },
    ],
    challenges: [
      'Smooth 60fps animation while respecting battery life.',
      'Offline‑first sync that never loses a session.',
      'Designing analytics that motivate without shaming.',
    ],
    architecture: [
      'React Native app with a native‑feeling navigation and gesture layer',
      'Offline‑first local store with background sync',
      'Reanimated‑driven micro‑interactions and haptics',
      'Lightweight API for sync + insights aggregation',
    ],
    results: [
      { value: '4.8★', label: 'Average store rating' },
      { value: '60fps', label: 'On mid‑range devices' },
      { value: '+27%', label: 'Weekly retention' },
    ],
    tags: ['React Native', 'Reanimated', 'Node.js', 'SQLite'],
    gallery: [focuspaceA, focuspaceB, focuspaceC],
    links: { live: '', github: 'https://github.com/' },
  },
]

export function getProject(slug) {
  return projects.find((p) => p.slug === slug) || null
}

export function getAdjacent(slug) {
  const i = projects.findIndex((p) => p.slug === slug)
  if (i === -1) return { prev: null, next: null }
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  }
}

export default projects
