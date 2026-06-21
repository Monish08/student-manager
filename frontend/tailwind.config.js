/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0B1120',
          900: '#101830',
          800: '#16203F',
          700: '#202C52',
          600: '#2D3B6B',
        },
        parchment: {
          50: '#FBF8F1',
          100: '#F4EEDF',
          200: '#E9DEC4',
        },
        gold: {
          400: '#F2B544',
          500: '#E8A323',
          600: '#C8841A',
        },
        ember: {
          400: '#E8633F',
          500: '#D14B2C',
        },
        sage: {
          400: '#5FA982',
          500: '#3F8C68',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,17,32,0.06), 0 8px 24px -8px rgba(11,17,32,0.18)',
        glow: '0 0 0 1px rgba(232,163,35,0.4), 0 0 24px rgba(232,163,35,0.25)',
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(180deg, rgba(232,163,35,0.08), transparent 60%)',
      },
    },
  },
  plugins: [],
};
