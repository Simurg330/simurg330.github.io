/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#07060a',
        nocturne: '#0e0c13',
        sanctum: '#15111e',
        parchment: '#cfc8dc',
        amethyst: {
          DEFAULT: '#9d86c2',
          light: '#c4b3e0',
          bright: '#efe9f7',
          dark: '#4a3a68',
          muted: '#8d84a0',
          deep: '#2a1f3d'
        }
      },
      fontFamily: {
        gothic: ['"UnifrakturCook"', 'serif'],
        display: ['"Cinzel"', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif']
      },
      boxShadow: {
        'glow': '0 0 25px rgba(157, 134, 194, 0.2)',
        'glow-lg': '0 0 45px rgba(157, 134, 194, 0.35)',
        'inner-gothic': 'inset 0 0 140px rgba(0, 0, 0, 0.92)'
      },
      animation: {
        'float-slow': 'floatSlow 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite'
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(8px)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' }
        }
      }
    }
  },
  plugins: []
};
