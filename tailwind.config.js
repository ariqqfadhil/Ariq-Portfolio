/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        pink: {
          brand: "#F075AE",
        },
        yellow: {
          brand: "#F7DB91",
        },
        cream: {
          brand: "#FFFDCE",
        },
        green: {
          brand: "#9BC264",
        },
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};