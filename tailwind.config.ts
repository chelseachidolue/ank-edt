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
        cream: {
          DEFAULT: '#FAF9F6',
          50: '#FDFCFA',
          100: '#FAF9F6',
          200: '#F2F0EA',
          300: '#E8E5DC',
        },
        gold: {
          DEFAULT: '#B8963E',
          light: '#D4B86A',
          pale: '#EFE0B4',
          dark: '#8E7230',
        },
        'warm-gray': {
          DEFAULT: '#6B6968',
          light: '#9B9896',
          lighter: '#C8C5C2',
        },
        'border-warm': '#E6E4DF',
        obsidian: '#0D0D0D',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-2xl': ['5rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-xl': ['4rem', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-lg': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        'display-md': ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'display-sm': ['1.75rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      maxWidth: {
        editorial: '720px',
        site: '1360px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
    },
  },
  plugins: [],
}

export default config
