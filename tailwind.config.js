/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rwanda: {
          blue: '#00A3E0',
          yellow: '#FFD100',
          green: '#00A651',
          dark: '#0f0f0f',
          darker: '#0a0a0a',
          light: '#f5f5f5',
          gray: '#1f1f1f',
          border: '#2a2a2a'
        }
      }
    },
  },
  plugins: [],
}
