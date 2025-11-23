/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'usd-blue': {
          '900': '#003366',
          '800': '#0D4F8C',
          '700': '#1A6BB3',
          '600': '#2687D9',
        },
        'usd-torero': {
          '500': '#F7941D',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'serif': ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}

