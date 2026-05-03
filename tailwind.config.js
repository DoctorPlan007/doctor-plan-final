/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./client/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gold': '#d4af37',
        'crema': '#fdfbf7',
        'azul-profundo': '#0a192f',
      },
      boxShadow: {
        'tornasol': '0 0 30px rgba(30, 64, 175, 0.5), inset 0 0 20px rgba(212, 175, 55, 0.2)',
      }
    },
  },
  plugins: [],
}
