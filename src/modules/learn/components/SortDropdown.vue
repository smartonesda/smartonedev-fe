<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { ChevronDown, SlidersHorizontal } from 'lucide-vue-next'

defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  options: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])

const isOpen = ref(false)
const dropdownRef = ref(null)

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const selectOption = (opt) => {
  emit('update:modelValue', opt)
  isOpen.value = false
}

const handleClickOutside = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <div class="relative inline-block text-left" ref="dropdownRef">
    <button
      type="button"
      @click="toggleDropdown"
      :aria-expanded="isOpen"
      class="min-h-[44px] flex items-center gap-2 px-3.5 bg-swiss-ground border border-swiss-ink/30 hover:border-swiss-ink rounded-[2px] text-swiss-ink text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer"
    >
      <SlidersHorizontal class="w-3.5 h-3.5 text-swiss-crimson shrink-0" />
      <span>Urutkan: {{ modelValue }}</span>
      <ChevronDown
        class="w-4 h-4 text-swiss-muted transition-transform duration-150"
        :class="{ 'rotate-180': isOpen }"
      />
    </button>

    <div
      v-if="isOpen"
      class="absolute right-0 mt-1.5 w-48 bg-swiss-ground border border-swiss-ink z-30 divide-y divide-swiss-hairline"
    >
      <button
        v-for="opt in options"
        :key="opt"
        type="button"
        @click="selectOption(opt)"
        class="block w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer"
        :class="
          modelValue === opt
            ? 'bg-swiss-ink text-white font-bold'
            : 'text-swiss-body hover:bg-swiss-paper hover:text-swiss-ink'
        "
      >
        {{ opt }}
      </button>
    </div>
  </div>
</template>
