/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Editorial trio.
        forest: {
          DEFAULT: "#1a2e23",
          50: "#e6ebe8",
          100: "#c7d2cb",
          400: "#4f6c5e",
          700: "#26402f",
          800: "#1f3528",
          900: "#1a2e23",
          950: "#101d16",
        },
        cream: {
          DEFAULT: "#ece6d8",
          50: "#f4f0e6",
          100: "#ece6d8",
          200: "#ddd4bf",
        },
        clay: {
          DEFAULT: "#b8896f",
          dark: "#9b6f56",
          light: "#cea38c",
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
