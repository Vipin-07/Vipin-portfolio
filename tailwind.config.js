/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Each token resolves to an "R G B" CSS variable so Tailwind's
        // opacity modifiers (e.g. bg-amber/15) keep working, and the actual
        // value flips automatically between :root and .dark in index.css —
        // no component ever needs a dark: variant.
        paper: 'rgb(var(--c-paper) / <alpha-value>)',
        paperline: 'rgb(var(--c-paperline) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        inkdim: 'rgb(var(--c-inkdim) / <alpha-value>)',
        navy: 'rgb(var(--c-navy) / <alpha-value>)',
        amber: 'rgb(var(--c-amber) / <alpha-value>)',
        teal: 'rgb(var(--c-teal) / <alpha-value>)',
        coral: 'rgb(var(--c-coral) / <alpha-value>)',
        card: 'rgb(var(--c-card) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      maxWidth: {
        wrap: '1180px',
      },
    },
  },
  plugins: [],
}
