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
        'q-gradient-subtle': 'linear-gradient(135deg, rgba(255,138,0,0.08) 0%, rgba(255,46,138,0.08) 35%, rgba(192,38,211,0.08) 70%, rgba(124,58,237,0.08) 100%)',
        'q-waves': 'radial-gradient(ellipse at 50% 100%, rgba(34, 195, 238, 0.15) 0%, rgba(14, 165, 233, 0.05) 50%, transparent 80%)',
      },
      boxShadow: {
        'kiosk': '0 20px 40px -15px rgba(11, 27, 58, 0.12), 0 0 0 2px #0A0A0A',
        'kiosk-glow': '0 0 50px -10px rgba(255, 46, 138, 0.3), 0 20px 40px -15px rgba(11, 27, 58, 0.15)',
        'card-hover': '0 20px 35px -10px rgba(14, 165, 233, 0.15), 0 0 0 2px #0A0A0A',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-paper': 'floatPaper 4s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'marquee': 'marquee 25s linear infinite',
        'marquee-reverse': 'marqueeReverse 25s linear infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        floatPaper: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
    },
  },
  plugins: [],
}
