// Caminhos relativos à raiz do projeto (onde os scripts npm são executados).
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
        serif: ['Fraunces', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      animation: {
        flutuar: 'flutuar 7s ease-in-out infinite',
        'flutuar-lento': 'flutuar 10s ease-in-out infinite',
        brilho: 'brilho 3s ease-in-out infinite',
        'pulso-suave': 'pulso 2.5s ease-in-out infinite',
        deriva: 'deriva 18s linear infinite',
        'girar-lento': 'girar 30s linear infinite',
        'girar-reverso': 'girar 45s linear infinite reverse',
        'subir-particula': 'subirParticula 12s linear infinite',
        'brilhar-pulsante': 'brilharPulsante 4s ease-in-out infinite'
      },
      keyframes: {
        flutuar: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' }
        },
        brilho: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' }
        },
        pulso: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.6)', opacity: '0' }
        },
        deriva: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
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
        },
        brilharPulsante: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.1)' }
        }
      }
    }
  },
  plugins: []
};