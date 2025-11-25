/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#bfbeb9ff",
        primary: "#3b82f6",
        secondary: "#1e293b",
      },
    },
  },
  plugins: [],
};