/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        fundo: 'rgb(var(--fundo) / <alpha-value>)',
        superficie: 'rgb(var(--superficie) / <alpha-value>)',
        elevada: 'rgb(var(--elevada) / <alpha-value>)',
        texto: 'rgb(var(--texto) / <alpha-value>)',
        'texto-suave': 'rgb(var(--texto-suave) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        destaque: 'rgb(var(--destaque) / <alpha-value>)',
        'destaque-suave': 'rgb(var(--destaque-suave) / <alpha-value>)',
        borda: 'rgb(var(--borda) / <alpha-value>)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      animation: {
        'pulso-suave': 'pulso 2.5s ease-in-out infinite'
      },
      keyframes: {
        pulso: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.6)', opacity: '0' }
        },
        girar: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        },
        subirParticula: {
          '0%': { transform: 'translateY(110vh) translateX(0)', opacity: '0' },
          '10%': { opacity: '0.7' },
          '90%': { opacity: '0.7' },
          '100%': { transform: 'translateY(-10vh) translateX(40px)', opacity: '0' }
        }
      }
    }
  },
  plugins: []
};