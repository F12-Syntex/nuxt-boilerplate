<!-- File: components/Public/CNavbar.vue -->
<script setup>
import { ref } from 'vue'

const mobileMenu = ref(false)
</script>

<template>
  <nav class="sticky top-0 z-50 bg-base-100/80 backdrop-blur-xl border-b border-base-300">
    <div class="container mx-auto px-6">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-3 group">
          <div class="relative">
            <div class="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
            <div class="relative bg-gradient-to-br from-primary to-secondary p-3 rounded-2xl">
              <svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.8 18.4L14 10.67V6.5l1.35-1.69C15.61 4.48 15.38 4 14.96 4H9.04c-.42 0-.65.48-.39.81L10 6.5v4.17L3.2 18.4c-.49.66-.02 1.6.8 1.6h16c.82 0 1.29-.94.8-1.6z"/>
              </svg>
            </div>
          </div>
          <div>
            <h1 class="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Nuxt Boilerplate
            </h1>
            <p class="text-xs text-base-content/60">Modern & Fast</p>
          </div>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-6">
          <NuxtLink 
            to="/features" 
            class="text-base-content/70 hover:text-base-content transition-colors font-medium"
          >
            Features
          </NuxtLink>
          <NuxtLink 
            to="/docs" 
            class="text-base-content/70 hover:text-base-content transition-colors font-medium"
          >
            Documentation
          </NuxtLink>
          <NuxtLink 
            to="/contact" 
            class="text-base-content/70 hover:text-base-content transition-colors font-medium"
          >
            Contact
          </NuxtLink>
          
          <div class="w-px h-6 bg-base-300"></div>
          
          <NavBarThemeSwitcher />
          
          <button
            @click="navigateTo('/auth/login')"
            class="btn btn-primary btn-sm gap-2 shadow-lg shadow-primary/30"
          >
            <i class="mdi mdi-login text-lg"></i>
            Sign In
          </button>
        </div>

        <!-- Mobile Menu Button -->
        <button 
          @click="mobileMenu = !mobileMenu"
          class="md:hidden btn btn-ghost btn-sm btn-circle"
        >
          <i class="mdi text-xl" :class="mobileMenu ? 'mdi-close' : 'mdi-menu'"></i>
        </button>
      </div>

      <!-- Mobile Menu -->
      <Transition
        enter-active-class="transition-all duration-200"
        leave-active-class="transition-all duration-200"
        enter-from-class="opacity-0 -translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-4"
      >
        <div v-if="mobileMenu" class="md:hidden pb-6 space-y-3">
          <NuxtLink 
            to="/features" 
            class="block px-4 py-2 rounded-lg hover:bg-base-200 transition-colors"
            @click="mobileMenu = false"
          >
            Features
          </NuxtLink>
          <NuxtLink 
            to="/docs" 
            class="block px-4 py-2 rounded-lg hover:bg-base-200 transition-colors"
            @click="mobileMenu = false"
          >
            Documentation
          </NuxtLink>
          <NuxtLink 
            to="/contact" 
            class="block px-4 py-2 rounded-lg hover:bg-base-200 transition-colors"
            @click="mobileMenu = false"
          >
            Contact
          </NuxtLink>
          <div class="flex items-center justify-between px-4 py-2">
            <span class="text-sm font-medium">Theme</span>
            <NavBarThemeSwitcher />
          </div>
          <button
            @click="navigateTo('/auth/login')"
            class="w-full btn btn-primary gap-2"
          >
            <i class="mdi mdi-login"></i>
            Sign In
          </button>
        </div>
      </Transition>
    </div>
  </nav>
</template>