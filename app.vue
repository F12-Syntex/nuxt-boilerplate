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
    <div v-if="toast" class="toast toast-top toast-end z-50">
      <div :class="`alert ${color === 'success' ? 'alert-success' : color === 'error' ? 'alert-error' : 'alert-info'}`">
        <IconCheckCircle v-if="color === 'success'" />
        <IconAlertCircle v-else-if="color === 'error'" />
        <IconInformationOutline v-else />
        <span>{{ message }}</span>
      </div>
    </div>
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts">
import { IconCheckCircle, IconAlertCircle, IconInformationOutline } from '@iconify-prerendered/vue-mdi'
</script>