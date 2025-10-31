import { RouteRules } from "./config/RouteRules"

export default defineNuxtConfig({
  ssr: true,
  css: ["~/assets/css/main.css"],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  modules: [
    async (options, nuxt) => {
    },
    "@pinia/nuxt",
  ],

  routeRules: RouteRules,

  // @ts-ignore
  googleFonts: {
    families: {
      Poppins: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    },
    download: false,
    useStylesheet: true,
  },

  nitro: {
    preset: "node-server",
  },

  pinia: {
    storesDirs: ["./stores/**"],
  },
})
