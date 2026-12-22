/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          plum: '#4B1E5A',
          pink: '#C2185B',
          blush: '#FDE7F0',
          gold: '#E0B04B',
          cream: '#FFF9F5',
          ink: '#2D1B36',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        script: ['"Kaushan Script"', 'cursive'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}