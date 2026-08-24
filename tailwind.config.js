/** @type {import('tailwindcss').Config} */
const withOpacity = (v) => `rgb(var(${v}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: withOpacity('--bg'),
        'bg-2': withOpacity('--bg-2'),
        surface: withOpacity('--surface'),
        ink: withOpacity('--ink'),
        'ink-2': withOpacity('--ink-2'),
        line: withOpacity('--line'),
        accent: withOpacity('--accent'),
        'accent-ink': withOpacity('--accent-ink'),
      },
      fontFamily: {
        display: 'var(--font-display)',
        sans: 'var(--font-body)',
        serif: '"Instrument Serif", Georgia, serif',
        syne: '"Syne", system-ui, sans-serif',
        mono: '"Space Grotesk", ui-monospace, monospace',
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
      },
      maxWidth: {
        edge: '1600px',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out-quart': 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'marquee-rev': {
          from: { transform: 'translateX(-50%)' },
          to: { transform: 'translateX(0)' },
        },
      },
      animation: {
        marquee: 'marquee var(--marquee-duration, 40s) linear infinite',
        'marquee-rev': 'marquee-rev var(--marquee-duration, 40s) linear infinite',
      },
    },
  },
  plugins: [],
}
