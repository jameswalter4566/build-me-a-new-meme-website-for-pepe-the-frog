/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pepe: {
          50: '#f2fbe9',
          100: '#e0f5cb',
          200: '#c3ea9c',
          300: '#9fdb64',
          400: '#7ec73a',
          500: '#5fae1f',
          600: '#489015',
          700: '#386e14',
          800: '#2f5716',
          900: '#294a17',
          950: '#122806',
        },
        swamp: {
          900: '#0b0f0a',
          800: '#111710',
          700: '#182016',
        },
      },
      fontFamily: {
        display: ['"Luckiest Guy"', '"Bangers"', 'Impact', 'system-ui', 'sans-serif'],
        meme: ['"Bangers"', '"Luckiest Guy"', 'Impact', 'system-ui', 'sans-serif'],
        body: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0) rotate(-2deg)' },
          '50%': { transform: 'translateY(-18px) rotate(2deg)' },
        },
        wobble: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 92%, 100%': { transform: 'scaleY(1)' },
          '96%': { transform: 'scaleY(0.1)' },
        },
        pop: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        wobble: 'wobble 2.5s ease-in-out infinite',
        marquee: 'marquee 24s linear infinite',
        blink: 'blink 5s ease-in-out infinite',
        pop: 'pop 0.4s ease-out both',
        'spin-slow': 'spinSlow 14s linear infinite',
      },
    },
  },
  plugins: [],
}
