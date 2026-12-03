/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff', 100: '#dbe7ff', 200: '#bed2ff', 300: '#92b4ff',
          400: '#5e8bff', 500: '#3563ff', 600: '#1e40f5', 700: '#182fe1',
          800: '#1a29b6', 900: '#1b298f', 950: '#141c5e',
        },
        ink: {
          50: '#f6f7fb', 100: '#eaeef6', 200: '#d3dae7', 300: '#aeb9ce',
          400: '#8291b0', 500: '#627197', 600: '#4c597a', 700: '#3e4863',
          800: '#353e54', 900: '#0e1327', 950: '#060a1a',
        },
        navy: {
          50: '#eef2ff', 100: '#dce3ff', 200: '#bcc8ff', 300: '#8fa2ff',
          400: '#607aff', 500: '#3a52f5', 600: '#2535e0', 700: '#1e29b5',
          800: '#1a248f', 900: '#0b1220', 950: '#070c17',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15,20,36,.04), 0 8px 24px -8px rgba(15,20,36,.10)',
        glow: '0 0 0 1px rgba(53,99,255,.15), 0 12px 32px -8px rgba(53,99,255,.35)',
      },
      animation: {
        'fade-in': 'fadeIn .35s ease-out',
        'slide-up': 'slideUp .4s cubic-bezier(.16,1,.3,1)',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideUp: { '0%': { opacity: 0, transform: 'translateY(12px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
};