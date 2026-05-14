/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          400: '#D4AF37',
          500: '#C4A237',
          600: '#B8960C',
          700: '#9A7D0A',
        },
        navy: {
          800: '#1D2E43',
          900: '#152232',
        },
        cream: {
          50: '#FFFDF5',
          100: '#FFF8E7',
          200: '#FFF0C8',
        }
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
