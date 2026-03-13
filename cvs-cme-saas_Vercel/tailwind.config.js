/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#f0f4ff',
          100: '#dde6ff',
          200: '#c2d1ff',
          300: '#9ab3ff',
          400: '#7090ff',
          500: '#4d6fff',
          600: '#2f4dff',
          700: '#1f3aeb',
          800: '#1a2fb8',
          900: '#0B1426',
          950: '#060b18',
        },
        teal: {
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
        },
        gold: {
          300: '#fcd34d',
          400: '#C9A84C',
          500: '#b8961f',
        },
        cream: {
          50:  '#FDFCFA',
          100: '#FAF8F5',
          200: '#F5F1EB',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body:    ['var(--font-dm-sans)',  'system-ui', 'sans-serif'],
        mono:    ['var(--font-jetbrains)', 'monospace'],
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease forwards',
        'fade-in':    'fadeIn 0.4s ease forwards',
        'slide-in':   'slideIn 0.3s ease forwards',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp:    { '0%': { opacity: 0, transform: 'translateY(20px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        fadeIn:    { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideIn:   { '0%': { opacity: 0, transform: 'translateX(-10px)' }, '100%': { opacity: 1, transform: 'translateX(0)' } },
        pulseSoft: { '0%, 100%': { opacity: 1 }, '50%': { opacity: 0.6 } },
      },
      boxShadow: {
        'card':    '0 1px 3px rgba(11,20,38,0.08), 0 4px 16px rgba(11,20,38,0.06)',
        'card-lg': '0 4px 6px rgba(11,20,38,0.06), 0 12px 32px rgba(11,20,38,0.12)',
        'glow':    '0 0 24px rgba(0,194,203,0.25)',
      },
    },
  },
  plugins: [],
}
