<!-- File: components/NavBar/ThemeSwitcher.vue -->
<template>
  <div>
    <!-- Compact Trigger -->
    <div class="flex items-center gap-2">
      <button
        @click="isModalOpen = true"
        class="btn btn-ghost btn-sm gap-2 relative overflow-hidden group"
        type="button"
      >
        <div class="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <i v-if="isDark" class="mdi mdi-weather-night text-lg relative z-10"></i>
        <i v-else class="mdi mdi-white-balance-sunny text-lg relative z-10"></i>
      </button>
    </div>

    <!-- Redesigned Modal -->
    <UniversalModal
      v-model="isModalOpen"
      title="Choose Your Theme"
      modal-class="max-w-6xl"
    >
      <template #header>
        <div class="mt-6">
          <!-- Search Bar -->
          <div class="relative">
            <i class="mdi mdi-magnify absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40 text-xl"></i>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search themes by name or style..."
              class="input input-bordered w-full pl-12 pr-4 h-12 text-base"
              autofocus
            />
            <div v-if="searchQuery" class="absolute right-3 top-1/2 -translate-y-1/2">
              <button @click="searchQuery = ''" class="btn btn-ghost btn-sm btn-circle">
                <i class="mdi mdi-close"></i>
              </button>
            </div>
          </div>

          <!-- Quick Filters -->
          <div class="flex flex-wrap gap-2 mt-4">
            <button
              @click="searchQuery = ''"
              :class="!searchQuery ? 'btn-primary' : 'btn-ghost'"
              class="btn btn-sm"
            >
              All Themes
            </button>
            <button
              @click="searchQuery = 'dark'"
              class="btn btn-sm btn-ghost"
            >
              <i class="mdi mdi-weather-night mr-1"></i>
              Dark Themes
            </button>
            <button
              @click="searchQuery = 'light'"
              class="btn btn-sm btn-ghost"
            >
              <i class="mdi mdi-white-balance-sunny mr-1"></i>
              Light Themes
            </button>
          </div>
        </div>
      </template>

      <div class="py-8">
        <!-- Theme Grid -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <button
            v-for="t in filteredThemes"
            :key="t.value"
            @click="selectTheme(t.value)"
            :data-theme="t.value"
            class="relative group overflow-hidden rounded-2xl transition-all duration-300 hover:scale-105"
            :class="currentTheme === t.value ? 'ring-4 ring-primary shadow-2xl scale-105' : 'hover:shadow-xl'"
          >
            <div class="bg-base-100 p-5 h-full flex flex-col gap-3 border-2 border-base-300 group-hover:border-primary/50 transition-colors">
              <!-- Color Preview -->
              <div class="flex gap-2 mb-1">
                <div class="w-3 h-3 rounded-full bg-primary ring-2 ring-primary/20"></div>
                <div class="w-3 h-3 rounded-full bg-secondary ring-2 ring-secondary/20"></div>
                <div class="w-3 h-3 rounded-full bg-accent ring-2 ring-accent/20"></div>
              </div>

              <!-- Preview Content -->
              <div class="space-y-2 flex-1">
                <div class="h-8 bg-primary/20 rounded-lg w-full"></div>
                <div class="h-2 bg-base-content/10 rounded w-3/4"></div>
                <div class="h-2 bg-base-content/5 rounded w-1/2"></div>
              </div>

              <!-- Theme Info -->
              <div class="pt-3 border-t border-base-300">
                <p class="text-sm font-bold text-base-content capitalize truncate">
                  {{ t.label }}
                </p>
                <div class="flex items-center gap-2 mt-1">
                  <i v-if="t.isDark" class="mdi mdi-weather-night text-xs text-base-content/60"></i>
                  <i v-else class="mdi mdi-white-balance-sunny text-xs text-base-content/60"></i>
                  <span class="text-xs text-base-content/60">
                    {{ t.isDark ? 'Dark' : 'Light' }}
                  </span>
                </div>
              </div>

              <!-- Selected Badge -->
              <div
                v-if="currentTheme === t.value"
                class="absolute -top-1 -right-1 bg-primary text-primary-content rounded-full p-2 shadow-lg ring-4 ring-base-100"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
              </div>
            </div>
          </button>
        </div>

        <!-- Empty State -->
        <div v-if="filteredThemes.length === 0" class="text-center py-16">
          <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-base-200 flex items-center justify-center">
            <i class="mdi mdi-emoticon-sad-outline text-4xl text-base-content/30"></i>
          </div>
          <p class="text-lg font-medium text-base-content/80 mb-2">No themes found</p>
          <p class="text-sm text-base-content/60">Try adjusting your search: "{{ searchQuery }}"</p>
          <button @click="searchQuery = ''" class="btn btn-sm btn-primary mt-4">
            Clear Search
          </button>
        </div>
      </div>

      <template #footer>
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="text-sm text-base-content/70">
            <i class="mdi mdi-palette mr-2"></i>
            {{ filteredThemes.length }} theme{{ filteredThemes.length !== 1 ? 's' : '' }} available
          </div>
          <div class="flex gap-2">
            <button @click="isModalOpen = false" class="btn btn-ghost">
              Close
            </button>
            <button @click="isModalOpen = false" class="btn btn-primary">
              <i class="mdi mdi-check mr-2"></i>
              Apply Theme
            </button>
          </div>
        </div>
      </template>
    </UniversalModal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useTheme } from 'vuetify'

const themes = [
  { value: 'brand', label: 'Brand', isDark: false },
  { value: 'branddark', label: 'Brand Dark', isDark: true },
  { value: 'light', label: 'Light', isDark: false },
  { value: 'dark', label: 'Dark', isDark: true },
  { value: 'cupcake', label: 'Cupcake', isDark: false },
  { value: 'bumblebee', label: 'Bumblebee', isDark: false },
  { value: 'emerald', label: 'Emerald', isDark: false },
  { value: 'corporate', label: 'Corporate', isDark: false },
  { value: 'synthwave', label: 'Synthwave', isDark: true },
  { value: 'retro', label: 'Retro', isDark: false },
  { value: 'cyberpunk', label: 'Cyberpunk', isDark: true },
  { value: 'valentine', label: 'Valentine', isDark: false },
  { value: 'forest', label: 'Forest', isDark: true },
  { value: 'aqua', label: 'Aqua', isDark: false },
  { value: 'lofi', label: 'Lo-Fi', isDark: false },
  { value: 'pastel', label: 'Pastel', isDark: false },
  { value: 'fantasy', label: 'Fantasy', isDark: false },
  { value: 'wireframe', label: 'Wireframe', isDark: false },
  { value: 'black', label: 'Black', isDark: true },
  { value: 'luxury', label: 'Luxury', isDark: true },
  { value: 'dracula', label: 'Dracula', isDark: true },
  { value: 'cmyk', label: 'CMYK', isDark: false },
  { value: 'autumn', label: 'Autumn', isDark: false },
  { value: 'business', label: 'Business', isDark: true },
  { value: 'acid', label: 'Acid', isDark: false },
  { value: 'lemonade', label: 'Lemonade', isDark: false },
  { value: 'night', label: 'Night', isDark: true },
  { value: 'coffee', label: 'Coffee', isDark: true },
  { value: 'winter', label: 'Winter', isDark: false },
]

const DARK_THEME_NAME = 'branddark'
const STORAGE_KEY = 'theme'
const DEFAULT_THEME = 'brand'

const currentTheme = ref(DEFAULT_THEME)
const searchQuery = ref('')
const isModalOpen = ref(false)

const isDark = computed(() => {
  const t = themes.find(t => t.value === currentTheme.value)
  return t?.isDark ?? false
})

const filteredThemes = computed(() => {
  if (!searchQuery.value) return themes
  const query = searchQuery.value.toLowerCase()
  return themes.filter(t =>
    t.label.toLowerCase().includes(query) ||
    t.value.toLowerCase().includes(query) ||
    (query === 'dark' && t.isDark) ||
    (query === 'light' && !t.isDark)
  )
})

const vuetifyTheme = useTheme()

function setHtmlTheme(theme) {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', theme)
}

function setVuetifyMode(dark) {
  vuetifyTheme.global.name.value = dark ? 'dark' : 'light'
  vuetifyTheme.global.current.value.dark = dark
}

function applyTheme() {
  const theme = currentTheme.value || DEFAULT_THEME
  setHtmlTheme(theme)
  setVuetifyMode(isDark.value)
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {}
}

function selectTheme(theme) {
  currentTheme.value = theme
  applyTheme()
  setTimeout(() => {
    isModalOpen.value = false
  }, 300)
}

function detectInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && themes.some(t => t.value === saved)) return saved
  } catch {}

  if (typeof window !== 'undefined' && window.matchMedia) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    return prefersDark ? DARK_THEME_NAME : DEFAULT_THEME
  }

  return DEFAULT_THEME
}

function toggleLightDark() {
  currentTheme.value = isDark.value ? 'brand' : DARK_THEME_NAME
  applyTheme()
}

watch(isModalOpen, (isOpen) => {
  if (!isOpen) {
    searchQuery.value = ''
  }
})

onMounted(() => {
  currentTheme.value = detectInitialTheme()
  applyTheme()
})

defineExpose({ currentTheme, isDark })
</script>