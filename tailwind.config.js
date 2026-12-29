/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Manrope', 'sans-serif'] }, colors: { ink: '#17213b', muted: '#74809a', brand: '#6257e8', mint: '#dff7ee' }, boxShadow: { soft: '0 18px 55px rgba(35, 45, 85, .07)' } } },
  plugins: [],
}
