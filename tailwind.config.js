/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: '#ffffff',
        surfaceAlt: '#f5f1ea',
        text: '#3b2a24',
        textSecondary: '#6b5e57',
        accent: '#8b1a1a',
        accentMuted: '#e5ded6',
        darkBrown: '#3b2a24',
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
