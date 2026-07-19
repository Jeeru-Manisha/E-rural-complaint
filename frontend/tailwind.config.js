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
        gov: {
          green: {
            50: '#f0fdf4',
            100: '#dcfce7',
            500: '#10b981', // Emerald
            600: '#059669',
            700: '#047857',
            900: '#064e3b',
          },
          blue: {
            50: '#f0f9ff',
            100: '#e0f2fe',
            500: '#0ea5e9', // Sky/Azure
            600: '#0284c7',
            700: '#0369a1',
            900: '#0c4a6e',
          },
          dark: {
            bg: '#0b0f19',      // Dark slate background
            card: '#161e2e',    // Darker cards
            border: '#243048',  // Sleek border borders
            text: '#f3f4f6'
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glass-light': '0 8px 32px 0 rgba(31, 38, 135, 0.04)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'soft': '0 10px 30px -10px rgba(0, 0, 0, 0.05)',
        'premium': '0 20px 40px -15px rgba(0, 0, 0, 0.1)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
