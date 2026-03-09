import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      colors: {
        navy: '#1B2A4A',
        amber: '#D4A853',
        emerald: '#10B981',
      },
      maxWidth: {
        prose: '640px',
      },
    },
  },
  plugins: [],
}

export default config
