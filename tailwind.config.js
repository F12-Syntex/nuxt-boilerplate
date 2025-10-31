// tailwind.config.js
/** @type {import('tailwindcss').Config} */
const daisyuiConfig = require("./daisyui.config.js");

module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {},
    screens: {
      none: "0px",
      sm: "600px",
      md: "960px",
      lg: "1280px",
    },
  },
  plugins: [require("daisyui")],
  daisyui: daisyuiConfig,
};