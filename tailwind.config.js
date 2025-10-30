/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      screens: {
        '3xl': '1600px',
        '4xl': '1920px',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        'poppins-bold': ['PoppinsBold', 'sans-serif'],
        mont: ['Montserrat', 'sans-serif'],
        'mont-bold': ['MontserratBold', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
