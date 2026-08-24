import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        ink: '#181B18',
        paper: '#F3EFE4',
        'brand-orange': '#FF6B35',
        'brand-orange-light': '#FF8A5B',
        'brand-blue': '#2E86AB',
        'brand-blue-light': '#4ECDC4',
        'brand-green': '#6FCF47',
        'brand-green-light': '#95E1D3',
        'brand-yellow': '#F9D71C',
        'brand-yellow-light': '#FFE66D',
      },
      backgroundImage: {
        'collaboration-gradient':
          'conic-gradient(from 0deg, #FF6B35, #F9D71C, #6FCF47, #2E86AB, #FF6B35)',
        'hero-gradient':
          'linear-gradient(135deg, #FF6B35 0%, #F9D71C 25%, #6FCF47 50%, #2E86AB 75%, #FF6B35 100%)',
        'section-gradient-orange': 'linear-gradient(135deg, #FF6B35, #FF8A5B)',
        'section-gradient-blue': 'linear-gradient(135deg, #2E86AB, #4ECDC4)',
        'section-gradient-green': 'linear-gradient(135deg, #6FCF47, #95E1D3)',
        'section-gradient-yellow': 'linear-gradient(135deg, #F9D71C, #FFE66D)',
      },
      fontFamily: {
        sans: ['Avenir Next', 'Hiragino Sans', 'Yu Gothic', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
export default config
