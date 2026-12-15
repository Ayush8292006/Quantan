/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#08090C', 2: '#0E1015', 3: '#161920', 4: '#21252E' },
        bone: { DEFAULT: '#F2EEE6', 2: '#E7E2D6', 3: '#D5CFC1' },
        mute: '#8A8F99',
        aqua: { DEFAULT: '#43B5E8', deep: '#1E8FC4' },
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: { tightest: '-0.045em' },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
