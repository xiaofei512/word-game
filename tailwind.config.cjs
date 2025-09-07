/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'anime-blue': '#87CEEB',
        'anime-pink': '#FFB6C1',
        'anime-yellow': '#FFFF99',
      },
      fontFamily: {
        'comic': ['Comic Neue', 'cursive'],
        'nunito': ['Nunito', 'sans-serif'],
      },
      animation: {
        'bounce-soft': 'bounce 1s ease-in-out infinite',
        'pulse-anime': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}