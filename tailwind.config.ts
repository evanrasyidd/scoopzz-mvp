import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // ── Grunge Street / Sticker Bomb ─────────────────────────
        paper:       '#EDE7DC', // aged poster paper background
        paperLight:  '#F7F2E9', // sticker / card surface
        ink:         '#191512', // near-black text & dark bg
        inkSoft:     '#3A342C', // secondary text
        rust:        '#D6472B', // spray red (error / hot)
        orange:      '#F2612F', // safety orange (primary action)
        pink:        '#E8557E', // marker pink accent
        lime:        '#B9C849', // spray lime accent
        blue:        '#3A62B4', // marker blue accent
        purple:      '#7A5AA8', // weird & wild
        yellow:      '#E7C44D', // tape / highlight
        edge:        '#D4C9B5', // torn edge / borders
      },
      borderRadius: {
        card:  '6px',
        btn:   '4px',
        badge: '99px',
        pill:  '99px',
      },
      fontFamily: {
        sans:    ['var(--font-space-grotesk)', 'Space Grotesk', 'sans-serif'],
        display: ['var(--font-anton)', 'Anton', 'sans-serif'],
        marker:  ['var(--font-permanent-marker)', 'Permanent Marker', 'cursive'],
        mono:    ['var(--font-space-mono)', 'Space Mono', 'monospace'],
      },
      boxShadow: {
        soft:  '4px 4px 0 rgba(25, 21, 18, 0.18)',
        lift:  '6px 6px 0 rgba(25, 21, 18, 0.28)',
        scoop: '8px 8px 0 rgba(25, 21, 18, 0.4)',
      },
    },
  },
  plugins: [],
}

export default config