/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FFFFFF',
        graphite: '#121212',
        muted: '#525252',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        section: 'clamp(5rem, 12vw, 9rem)',
        gutter: 'clamp(1.25rem, 4vw, 3rem)',
      },
      letterSpacing: {
        editorial: '0.015em',
      },
      boxShadow: {
        soft: '0 16px 40px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
}

