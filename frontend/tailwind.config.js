/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF9F5',
          200: '#F3EFE6',
          300: '#EBE5D8',
        },
        charcoal: {
          900: '#141715',
          800: '#1F2421',
          700: '#2F3632',
          600: '#47514B',
          500: '#647069',
          400: '#8A968F',
        },
        lavender: {
          50: '#FAF8FF',
          100: '#F3EFFF',
          200: '#E7DEFE',
          300: '#D2C2FD',
          400: '#B49BFC',
          500: '#946FFA',
          600: '#7C5CFC', // Brand accent
          700: '#6642E6',
          800: '#5432C2',
          900: '#43269F',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Noto Sans Devanagari', 'Noto Sans Gurmukhi', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 12px -2px rgba(124, 92, 252, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 20px -2px rgba(26, 32, 44, 0.05), 0 2px 6px -1px rgba(0, 0, 0, 0.02)',
        'elevated': '0 12px 32px -4px rgba(124, 92, 252, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
