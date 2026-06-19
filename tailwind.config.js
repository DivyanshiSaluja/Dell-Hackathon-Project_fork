/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        violet: {
          50:  '#292524',
          100: '#1c1917',
          200: '#0f0f0f',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          900: '#1E1B4B',
        },
        teal: {
          50:  '#f5f5f4',
          100: '#e7e5e4',
          500: '#059669',
          600: '#059669',
          700: '#047857',
        },
        emerald: {
          50:  '#f5f5f4',
          100: '#e7e5e4',
          200: '#d1fae5',
          400: '#6ee7b7',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#043f31',
        },
        amber: {
          50:  '#fef3c7',
          100: '#fde68a',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        rose: {
          100: '#ffe4e6',
          600: '#E11D48',
        },
        neutral: {
          50:  '#FAFAF9',
          100: '#F5F5F4',
          200: '#E7E5E4',
          400: '#A8A29E',
          600: '#57534E',
          800: '#292524',
          900: '#1C1917',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '12px',
        'xl': '8px',
        '3xl': '20px',
      },
      animation: {
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
