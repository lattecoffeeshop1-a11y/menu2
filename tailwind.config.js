/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        latte: {
          orange: "#f97316",
          gray: "#1f2937",
          black: "#0a0a0a"
        }
      }
    }
  },
  plugins: []
};