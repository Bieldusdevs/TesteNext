import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050505',
        ink: '#0B0B0C',
        ivory: '#F7F3EC',
        champagne: '#F1DDAE',
        gold: '#C8A96A',
        marble: '#E7E0D7',
        graphite: '#7D7D7D'
      },
      fontFamily: {
        serif: ['var(--font-serif)'],
        sans: ['var(--font-sans)']
      },
      boxShadow: {
        gold: '0 24px 90px rgba(200,169,106,.22)',
        editorial: '0 50px 140px rgba(0,0,0,.65)'
      },
      backgroundImage: {
        gold: 'linear-gradient(135deg,#9d7b35,#f2dcaa 46%,#9a7632)',
        noir: 'radial-gradient(circle at 70% 0%,rgba(200,169,106,.18),transparent 34%),linear-gradient(180deg,#050505 0%,#0b0b0c 48%,#050505 100%)'
      }
    }
  },
  plugins: []
}
export default config
