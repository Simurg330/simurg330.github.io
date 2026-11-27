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
        parchment: '#e9d8f2',
        amethyst: {
          DEFAULT: '#783F97',
          light: '#c49bd8',
          bright: '#f5eef8',
          dark: '#4a255f',
          muted: '#9b84aa',
          deep: '#241130'
        }
      },
      fontFamily: {
        gothic: ['"UnifrakturCook"', 'serif'],
        display: ['"Cinzel"', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif']
      },
      boxShadow: {
        'glow': '0 0 25px rgba(120, 63, 151, 0.35)',
        'glow-lg': '0 0 45px rgba(120, 63, 151, 0.55)',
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
