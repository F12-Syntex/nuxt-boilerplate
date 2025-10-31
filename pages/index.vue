<template>
  <div class="min-h-screen bg-base-100 text-base-content">
    <header class="px-[6%] py-4 border-b bg-base-100/70 backdrop-blur">
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="avatar">
            <div class="w-10 rounded-full bg-primary flex items-center justify-center">
              <IconNuxtjs class="text-primary-content text-xl" />
            </div>
          </div>
          <div>
            <h1 class="text-xl font-semibold">Nuxt Boilerplate</h1>
            <p class="text-xs opacity-70">Nuxt 4 + DaisyUI + Pinia</p>
          </div>
        </div>
        <NavBarThemeSwitcher />
      </div>
    </header>

    <section class="px-[6%] py-8">
      <div class="max-w-2xl">
        <h2 class="text-3xl font-semibold mb-3">
          Ship faster with Nuxt + DaisyUI
        </h2>
        <p class="opacity-80 mb-4">
          A clean foundation with theming, shared UI patterns, and utilities so you can focus on building features.
        </p>
        <div class="flex flex-wrap gap-2">
          <button class="btn btn-primary" @click="showToast?.('Hello from toast!', 'success')">
            Show toast
          </button>
          <NuxtLink to="/contact" class="btn btn-outline">
            Contact us
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="px-[6%] py-6">
      <div class="card bg-base-100 border border-base-300">
        <div class="card-body">
          <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h3 class="card-title">Demo Items</h3>
            <div class="flex flex-wrap gap-2">
              <div class="form-control">
                <label class="input input-bordered input-sm flex items-center gap-2 max-w-[260px]">
                  <IconMagnify />
                  <input
                    v-model="search"
                    type="text"
                    class="grow"
                    placeholder="Search..."
                  />
                  <button v-if="search" @click="search = ''" class="btn btn-ghost btn-xs btn-circle">
                    <IconClose />
                  </button>
                </label>
              </div>
              <button class="btn btn-primary btn-sm" @click="addItem">
                Add Item
                <IconPlus />
              </button>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="table table-zebra">
              <thead>
                <tr>
                  <th class="w-20">ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th class="w-32">Status</th>
                  <th class="w-24">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in paginatedItems" :key="item.id">
                  <td>{{ item.id }}</td>
                  <td>{{ item.name }}</td>
                  <td>{{ item.email }}</td>
                  <td>
                    <span :class="item.deleted ? 'badge badge-error' : 'badge badge-success'">
                      {{ item.deleted ? 'Deleted' : 'Active' }}
                    </span>
                  </td>
                  <td>
                    <button
                      class="btn btn-sm btn-error btn-outline"
                      @click="deleteItem(item)"
                    >
                      <IconDelete />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div v-if="totalPages > 1" class="flex justify-center mt-4">
            <div class="join">
              <button
                v-for="page in totalPages"
                :key="page"
                class="join-item btn btn-sm"
                :class="currentPage === page ? 'btn-active' : ''"
                @click="currentPage = page"
              >
                {{ page }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, inject } from 'vue'
import { IconClose, IconPlus, IconDelete, IconMagnify } from '@iconify-prerendered/vue-mdi'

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
const currentPage = ref(1)
const itemsPerPage = 5

const filteredItems = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return items.value
  return items.value.filter(i =>
    [String(i.id), i.name, i.email].some(v => String(v).toLowerCase().includes(q))
  )
})

const totalPages = computed(() => Math.ceil(filteredItems.value.length / itemsPerPage))

const paginatedItems = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredItems.value.slice(start, end)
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