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
        class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
        @click.self="closeModal"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

        <!-- Modal Content -->
        <Transition
          enter-active-class="transition-all duration-300"
          leave-active-class="transition-all duration-200"
          enter-from-class="opacity-0 translate-y-8 sm:translate-y-0 sm:scale-95"
          enter-to-class="opacity-100 translate-y-0 sm:scale-100"
          leave-from-class="opacity-100 translate-y-0 sm:scale-100"
          leave-to-class="opacity-0 translate-y-8 sm:translate-y-0 sm:scale-95"
        >
          <div
            v-if="modelValue"
            class="relative bg-base-100 w-full sm:max-w-2xl lg:max-w-4xl sm:rounded-2xl rounded-t-2xl shadow-2xl max-h-[90vh] sm:max-h-[85vh] flex flex-col"
            :class="modalClass"
          >
            <!-- Header -->
            <div class="sticky top-0 z-10 bg-base-100 px-6 pt-6 pb-4 border-b border-base-300 sm:rounded-t-2xl rounded-t-2xl">
              <div class="flex items-center justify-between">
                <h2 class="text-2xl font-bold text-base-content">{{ title }}</h2>
                <button
                  @click="closeModal"
                  class="btn btn-ghost btn-sm btn-circle"
                  aria-label="Close modal"
                >
                  <i class="mdi mdi-close text-xl"></i>
                </button>
              </div>
              <slot name="header"></slot>
            </div>

            <!-- Body -->
            <div class="flex-1 overflow-y-auto px-6">
              <slot></slot>
            </div>

            <!-- Footer (optional) -->
            <div v-if="$slots.footer" class="sticky bottom-0 bg-base-100 px-6 py-4 border-t border-base-300 sm:rounded-b-2xl">
              <slot name="footer"></slot>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    default: 'Modal'
  },
  modalClass: {
    type: String,
    default: ''
  },
  closeOnEscape: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update:modelValue', 'close'])

function closeModal() {
  emit('update:modelValue', false)
  emit('close')
}

// Handle escape key
function handleEscape(e) {
  if (props.closeOnEscape && e.key === 'Escape' && props.modelValue) {
    closeModal()
  }
}

// Prevent body scroll when modal is open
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