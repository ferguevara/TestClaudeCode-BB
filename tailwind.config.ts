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
        primary: {
          DEFAULT: '#009B77',
          light: '#e6f7f3',
          dark: '#008060',
        },
        status: {
          success: '#009B77',
          warning: '#ffa500',
          alert: '#ff9800',
          neutral: '#999',
        },
        market: {
          ireland: {
            bg: '#e6f7f3',
            text: '#009B77',
          },
          uk: {
            bg: '#e6f0ff',
            text: '#0066cc',
          },
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Oxygen',
          'Ubuntu',
          'Cantarell',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}
export default config
