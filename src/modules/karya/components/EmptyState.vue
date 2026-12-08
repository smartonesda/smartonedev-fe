<script setup>
import { FolderOpen } from 'lucide-vue-next'

defineProps({
  hasActiveFilter: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['reset'])
</script>

<template>
  <div class="border border-swiss-ink/25 bg-swiss-paper py-16 px-6 text-center flex flex-col items-center">
    <div class="w-12 h-12 border border-swiss-ink/25 bg-swiss-ground flex items-center justify-center mb-5 text-swiss-muted">
      <FolderOpen class="w-5 h-5" />
    </div>
    <h3 class="font-display font-bold text-xl text-swiss-ink">Belum Ada Karya yang Cocok</h3>
    <p class="mt-2 text-sm text-swiss-body max-w-md leading-relaxed">
      Tidak ditemukan proyek yang sesuai dengan kata kunci atau kategori yang dipilih saat ini.
    </p>
    <button
      v-if="hasActiveFilter"
      type="button"
      @click="$emit('reset')"
      class="mt-6 swiss-btn-outline !min-h-[40px] !px-5 !text-xs"
    >
      Reset Pencarian &amp; Filter
    </button>
  </div>
</template>
