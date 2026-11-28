/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'q-orange': '#FF8A00',
        'q-pink': '#FF2E8A',
        'q-magenta': '#C026D3',
        'q-purple': '#7C3AED',
        'q-cyan': '#22C3EE',
        'q-blue': '#0EA5E9',
        'q-deep': '#0B1B3A',
        'ink': '#0A0A0A',
        'paper': '#FFFFFF',
        'mist': '#F4F6FA',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'q-gradient': 'linear-gradient(135deg, #FF8A00 0%, #FF2E8A 35%, #C026D3 70%, #7C3AED 100%)',
        'q-gradient-h': 'linear-gradient(90deg, #FF8A00 0%, #FF2E8A 35%, #C026D3 70%, #7C3AED 100%)',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
