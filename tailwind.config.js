// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"  // all JSX/TSX files in src
  ],
  darkMode: 'class', // enable class-based dark mode
  theme: {
    extend: {
      // you can add custom colors or theme settings here
    },
  },
  plugins: [],
}
