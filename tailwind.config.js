/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          700: '#1e3a5f',
          800: '#162d4a',
          900: '#0f1e32',
        },
        gold: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px 0 rgba(30,58,95,0.08)',
        'card-hover': '0 8px 40px 0 rgba(30,58,95,0.16)',
      },
    },
  },
  plugins: [],
}
