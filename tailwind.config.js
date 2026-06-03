/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Editorial trio.
        forest: {
          DEFAULT: "rgb(var(--forest) / <alpha-value>)",
          50: "rgb(var(--forest-50) / <alpha-value>)",
          100: "rgb(var(--forest-100) / <alpha-value>)",
          400: "rgb(var(--forest-400) / <alpha-value>)",
          700: "rgb(var(--forest-700) / <alpha-value>)",
          800: "rgb(var(--forest-800) / <alpha-value>)",
          900: "rgb(var(--forest-900) / <alpha-value>)",
          950: "rgb(var(--forest-950) / <alpha-value>)",
        },
        cream: {
          DEFAULT: "rgb(var(--cream) / <alpha-value>)",
          50: "rgb(var(--cream-50) / <alpha-value>)",
          100: "rgb(var(--cream) / <alpha-value>)",
          200: "rgb(var(--cream-200) / <alpha-value>)",
        },
        clay: {
          DEFAULT: "rgb(var(--clay) / <alpha-value>)",
          dark: "rgb(var(--clay-dark) / <alpha-value>)",
          light: "rgb(var(--clay-light) / <alpha-value>)",
        },
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', "Fraunces", "Georgia", "serif"],
        sans: ['"Inter Tight Variable"', '"Inter Tight"', "Inter", "Helvetica", "sans-serif"],
      },
      letterSpacing: {
        tightest: "0em",
        tighter: "0em",
        tight: "0em",
        body: "0em",
        widest: "0.25em",
      },
    },
  },
  plugins: [],
};
