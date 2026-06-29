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
        'pink-punch':     '#FF3EA5',
        'electric-lemon': '#FFE135',
        spearmint:        '#3DFFC0',
        midnight:         '#1A1A2E',
        'ice-white':      '#FAFAFA',
      },
      borderRadius: {
        card:  '12px',
        btn:   '5px',
        badge: '3px',
        pill:  '99px',
      },
      fontFamily: {
        nunito:      ['var(--font-nunito)', 'Nunito', 'sans-serif'],
        display:     ['var(--font-bebas-neue)', 'Bebas Neue', 'cursive'],
      },
    },
  },
  plugins: [],
}

export default config
