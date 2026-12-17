/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './src/**/*.mjs', './assets/js/**/*.js'],
  theme: {
    screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1200px', '2xl': '1440px' },
    extend: {
      colors: {
        ink: { DEFAULT: '#0A1420', 900: '#0A1420', 800: '#101D2C', 700: '#1A2A3C', 600: '#2A3B4E' },
        steel: { 50: '#F4F6F8', 100: '#E9EDF1', 200: '#D6DCE3', 300: '#B4BEC9', 400: '#8A97A5', 500: '#627181', 600: '#4A5868', 700: '#344252' },
        petrol: { DEFAULT: '#00838A', 300: '#4FC3C3', 400: '#14A5A5', 500: '#009999', 600: '#00838A', 700: '#006A70' },
        nxgblue: { DEFAULT: '#1F67B1', 400: '#2E8FE0', 600: '#1A4FA0' },
        copper: '#C27A4A'
      },
      fontFamily: {
        display: ['Archivo', 'Lato', 'system-ui', 'sans-serif'],
        sans: ['Lato', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif']
      },
      maxWidth: { site: '1320px' },
      transitionTimingFunction: { 'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)' }
    }
  },
  plugins: []
};
