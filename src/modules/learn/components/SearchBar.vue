<script setup>
import { Search, X } from 'lucide-vue-next'

defineProps({
  modelValue: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

const clearSearch = () => {
  emit('update:modelValue', '')
}
</script>

<template>
  <div class="relative w-full md:max-w-md">
    <Search class="w-4 h-4 text-swiss-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
    <input
      type="text"
      :value="modelValue"
      @input="emit('update:modelValue', $event.target.value)"
      placeholder="Cari berdasarkan judul, teknologi, atau kategori..."
      aria-label="Cari guidebook"
      class="w-full min-h-[44px] pl-10 pr-10 bg-swiss-ground border border-swiss-ink/30 focus:border-swiss-ink rounded-[2px] text-sm text-swiss-ink placeholder:text-swiss-muted transition-colors"
    />
    <button
      v-if="modelValue"
      type="button"
      @click="clearSearch"
      aria-label="Hapus pencarian"
      class="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-swiss-muted hover:text-swiss-ink cursor-pointer"
    >
      <X class="w-4 h-4" />
    </button>
  </div>
</template>
