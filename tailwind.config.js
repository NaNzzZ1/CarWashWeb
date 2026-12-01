/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Warm dark ramp: a wash bay at night
        bay: {
          950: '#12110f',
          900: '#161513',
          850: '#1c1a18',
          800: '#262421',
          700: '#302d29',
        },
        fg: {
          DEFAULT: '#efe9de',
          2: '#aaa398',
          3: '#8a847a',
        },
        line: {
          DEFAULT: 'rgba(239, 233, 222, 0.08)',
          strong: 'rgba(239, 233, 222, 0.14)',
        },
        // Brand accent, used only for the primary action and prices
        gold: {
          DEFAULT: '#d4af37',
          light: '#e2c25a',
        },
      },
      fontFamily: {
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      animation: {
        rise: 'rise 480ms cubic-bezier(0.22, 1, 0.36, 1) both',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
