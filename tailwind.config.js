/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#2d4a3e",
          50: "#e8efeb",
          100: "#c5d4cc",
          200: "#9eb6ab",
          300: "#789989",
          400: "#5a8071",
          500: "#3f6759",
          600: "#345648",
          700: "#2d4a3e",
          800: "#1f352c",
          900: "#13201a",
        },
        cream: {
          DEFAULT: "#f5f1e8",
          50: "#fbfaf5",
          100: "#f5f1e8",
          200: "#ece5d2",
        },
        gold: {
          DEFAULT: "#a8915f",
          dark: "#8a7548",
          light: "#c7b384",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['Inter', '"Helvetica Neue"', 'sans-serif'],
      },
      letterSpacing: {
        widest: "0.25em",
      },
    },
  },
  plugins: [],
};
