<!-- File: pages/index.vue -->
<template>
  <div class="min-h-screen bg-base-100 text-base-content">
    <!-- Header -->
    <header class="px-[6%] py-4 border-b bg-base-100/70 backdrop-blur">
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <v-avatar size="40" class="bg-primary">
            <v-icon class="text-white">mdi-nuxt</v-icon>
          </v-avatar>
          <div>
            <h1 class="text-xl font-semibold">Nuxt Boilerplate</h1>
            <p class="text-xs opacity-70">Nuxt 3 + Vuetify 3 + Pinia</p>
          </div>
        </div>
        <NavBarThemeSwitcher />
      </div>
    </header>

    <!-- Hero -->
    <section class="px-[6%] py-8">
      <div class="max-w-2xl">
        <h2 class="text-3xl font-semibold mb-3">
          Ship faster with Nuxt + Vuetify
        </h2>
        <p class="opacity-80 mb-4">
          A clean foundation with theming, shared UI patterns, and utilities so you can focus on building features.
        </p>
        <div class="flex flex-wrap gap-2">
          <v-btn color="primary" @click="showToast?.('Hello from toast!', 'success')">
            Show toast
          </v-btn>
          <v-btn variant="outlined" to="/contact" nuxt>
            Contact us
          </v-btn>
        </div>
      </div>
    </section>

    <!-- Data table -->
    <section class="px-[6%] py-6">
      <v-card variant="flat" border>
        <v-card-title class="d-flex flex-wrap align-center justify-space-between gap-3">
          <div class="text-h6">Demo Items</div>
          <div class="d-flex flex-wrap gap-2">
            <v-text-field
              v-model="search"
              density="compact"
              variant="outlined"
              placeholder="Search..."
              prepend-inner-icon="mdi-magnify"
              clearable
              hide-details
              style="max-width: 260px"
            />
            <v-btn color="primary" @click="addItem">
              Add Item
              <v-icon end>mdi-plus</v-icon>
            </v-btn>
          </div>
        </v-card-title>

        <v-divider />

        <v-data-table
          :headers="headers"
          :items="filteredItems"
          item-key="id"
          :items-per-page="5"
        >
          <template #item.status="{ item }">
            <v-chip :color="item.deleted ? 'red' : 'green'" size="small" variant="flat">
              {{ item.deleted ? 'Deleted' : 'Active' }}
            </v-chip>
          </template>

          <template #item.actions="{ item }">
            <v-btn
              icon
              size="small"
              color="red"
              variant="tonal"
              @click="deleteItem(item)"
            >
              <v-icon>mdi-delete</v-icon>
            </v-btn>
          </template>
        </v-data-table>
      </v-card>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, inject } from 'vue'

const showToast: any = inject('showToast')

type DemoItem = { id: number; name: string; email: string; deleted?: boolean }

const items = ref<DemoItem[]>([
  { id: 1, name: 'Ada Lovelace', email: 'ada@example.com' },
  { id: 2, name: 'Alan Turing', email: 'alan@example.com' },
  { id: 3, name: 'Grace Hopper', email: 'grace@example.com' },
  { id: 4, name: 'Edsger Dijkstra', email: 'edsger@example.com' },
  { id: 5, name: 'Barbara Liskov', email: 'barbara@example.com' },
])

const search = ref('')

const headers = [
  { title: 'ID', key: 'id', width: 80 },
  { title: 'Name', key: 'name' },
  { title: 'Email', key: 'email' },
  { title: 'Status', key: 'status', width: 120 },
  { title: 'Actions', key: 'actions', sortable: false, width: 100 },
]

const filteredItems = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return items.value
  return items.value.filter(i =>
    [String(i.id), i.name, i.email].some(v => String(v).toLowerCase().includes(q))
  )
})

let nextId = 6
function addItem() {
  const id = nextId++
  items.value.unshift({
    id,
    name: `New User ${id}`,
    email: `user${id}@example.com`,
    deleted: false,
  })
  showToast?.('Item added', 'success')
}

function deleteItem(item: DemoItem) {
  items.value = items.value.map(i => 
    i.id === item.id ? { ...i, deleted: true } : i
  )
  showToast?.(`Deleted ${item.name}`, 'info')
}
</script>