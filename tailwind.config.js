// tailwind.config.js
/** @type {import('tailwindcss').Config} */
import daisyuiConfig from "./daisyui.config.js";

export const content = [
  "./components/**/*.{js,vue,ts}",
  "./layouts/**/*.vue",
  "./pages/**/*.vue",
  "./plugins/**/*.{js,ts}",
  "./app.vue",
  "./error.vue",
];
export const theme = {
  extend: {},
  screens: {
    none: "0px",
    sm: "600px",
    md: "960px",
    lg: "1280px",
  },
};
export const plugins = [require("daisyui")];
export const daisyui = daisyuiConfig;