<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-300"
      leave-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4"
        @click.self="closeModal"
      >
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

        <Transition
          enter-active-class="transition-all duration-300"
          leave-active-class="transition-all duration-200"
          enter-from-class="opacity-0 translate-y-8 md:translate-y-0 md:scale-95"
          enter-to-class="opacity-100 translate-y-0 md:scale-100"
          leave-from-class="opacity-100 translate-y-0 md:scale-100"
          leave-to-class="opacity-0 translate-y-8 md:translate-y-0 md:scale-95"
        >
          <div
            v-if="modelValue"
            class="relative bg-base-100 w-full md:rounded-2xl rounded-t-2xl shadow-2xl max-h-[90vh] md:max-h-[85vh] flex flex-col"
            :class="[sizeClass, modalClass]"
          >
            <div class="sticky top-0 z-10 bg-base-100 px-6 pt-6 pb-4 border-b border-base-300 md:rounded-t-2xl rounded-t-2xl">
              <div class="flex items-center justify-between">
                <h2 class="text-2xl font-bold text-base-content">{{ title }}</h2>
                <button
                  @click="closeModal"
                  class="btn btn-ghost btn-md btn-circle"
                  aria-label="Close modal"
                >
                  <IconClose />
                </button>
              </div>
              <slot name="header"></slot>
            </div>

            <div class="flex-1 overflow-y-auto px-6">
              <slot></slot>
            </div>

            <div v-if="$slots.footer" class="sticky bottom-0 bg-base-100 px-6 py-4 border-t border-base-300 md:rounded-b-2xl">
              <slot name="footer"></slot>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { IconClose } from '@iconify-prerendered/vue-mdi'
import { watch, computed } from 'vue'

const props = defineProps<{
  modelValue: boolean
  title?: string
  modalClass?: string
  closeOnEscape?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | 'full'
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'close': []
}>()

const sizeClass = computed(() => {
  const sizeMap = {
    xs: 'sm:max-w-xs sm:h-auto sm:max-h-[50vh]',
    sm: 'sm:max-w-sm sm:h-auto sm:max-h-[60vh]',
    md: 'sm:max-w-md sm:h-auto sm:max-h-[70vh]',
    lg: 'sm:max-w-lg sm:h-auto sm:max-h-[75vh]',
    xl: 'sm:max-w-xl sm:h-auto sm:max-h-[80vh]',
    '2xl': 'sm:max-w-2xl sm:h-auto sm:max-h-[85vh]',
    '3xl': 'sm:max-w-3xl sm:h-auto sm:max-h-[85vh]',
    '4xl': 'sm:max-w-4xl sm:h-auto sm:max-h-[90vh]',
    full: 'sm:max-w-full sm:mx-4 sm:h-auto sm:max-h-[90vh]'
  }
  return `${sizeMap[props.size || 'md']} h-[90vh]`
})

function closeModal() {
  emit('update:modelValue', false)
  emit('close')
}

function handleEscape(e: KeyboardEvent) {
  if (props.closeOnEscape !== false && e.key === 'Escape' && props.modelValue) {
    closeModal()
  }
}

watch(() => props.modelValue, (isOpen) => {
  if (typeof document === 'undefined') return
  
  if (isOpen) {
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
  } else {
    document.removeEventListener('keydown', handleEscape)
    document.body.style.overflow = ''
  }
})
</script>