<!-- File: app.vue -->
<script setup lang="ts">
const { toast, message, color, showToast } = useToast()

provide("toast", toast)
provide("message", message)
provide("color", color)
provide("showToast", showToast)

useHead({
  titleTemplate: (titleChunk: string | undefined) => {
    return titleChunk
      ? `${titleChunk} | ${process.env.APP_NAME || "Nuxt Boilerplate"}`
      : process.env.APP_NAME || "Nuxt Boilerplate"
  },
  meta: [
    {
      name: "author",
      content: process.env.AUTHOR || "Github: syntex",
    },
  ],
  link: [
    {
      rel: "icon",
      type: "image/x-icon",
      href: "/favicon.ico",
    },
  ],
})

useSeoMeta({})
</script>

<template>
  <NuxtLayout>
    <v-snackbar 
      v-model="toast" 
      :color="color" 
      :timeout="5000" 
      location="top right"
      rounded="lg"
      elevation="8"
    >
      <div class="d-flex align-center gap-3">
        <v-icon v-if="color === 'success'">mdi-check-circle</v-icon>
        <v-icon v-else-if="color === 'error'">mdi-alert-circle</v-icon>
        <v-icon v-else>mdi-information</v-icon>
        <span>{{ message }}</span>
      </div>
    </v-snackbar>
    <NuxtPage />
  </NuxtLayout>
</template>