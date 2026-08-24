// ============================================================
//  SKILLS / STACK — grouped for the experimental skills section,
//  plus a flat marquee list. Icons from React Icons (Simple Icons).
// ============================================================
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiFramer,
  SiGreensock,
  SiThreedotjs,
  SiFlutter,
  SiLaravel,
  SiPhp,
  SiNodedotjs,
  SiExpress,
  SiGraphql,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiGit,
  SiFigma,
  SiVite,
} from 'react-icons/si'

export const skillGroups = [
  {
    title: 'Frontend & Motion',
    items: [
      { name: 'React', Icon: SiReact },
      { name: 'Next.js', Icon: SiNextdotjs },
      { name: 'TypeScript', Icon: SiTypescript },
      { name: 'JavaScript', Icon: SiJavascript },
      { name: 'Tailwind CSS', Icon: SiTailwindcss },
      { name: 'Framer Motion', Icon: SiFramer },
      { name: 'GSAP', Icon: SiGreensock },
      { name: 'Three.js', Icon: SiThreedotjs },
    ],
  },
  {
    title: 'Mobile',
    items: [
      { name: 'React Native', Icon: SiReact },
      { name: 'Flutter', Icon: SiFlutter },
    ],
  },
  {
    title: 'Backend & APIs',
    items: [
      { name: 'Laravel', Icon: SiLaravel },
      { name: 'PHP', Icon: SiPhp },
      { name: 'Node.js', Icon: SiNodedotjs },
      { name: 'Express', Icon: SiExpress },
      { name: 'GraphQL', Icon: SiGraphql },
    ],
  },
  {
    title: 'Data & Infra',
    items: [
      { name: 'MySQL', Icon: SiMysql },
      { name: 'PostgreSQL', Icon: SiPostgresql },
      { name: 'MongoDB', Icon: SiMongodb },
      { name: 'Redis', Icon: SiRedis },
      { name: 'Docker', Icon: SiDocker },
      { name: 'Git', Icon: SiGit },
    ],
  },
  {
    title: 'Design & Tooling',
    items: [
      { name: 'Figma', Icon: SiFigma },
      { name: 'Vite', Icon: SiVite },
    ],
  },
]

// Flat list used by the running marquee
export const marqueeSkills = skillGroups.flatMap((g) => g.items.map((i) => i.name))

export default skillGroups
