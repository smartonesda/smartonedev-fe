<script setup>
import { Search, X } from 'lucide-vue-next'
import SortDropdown from '@/modules/learn/components/SortDropdown.vue'

defineProps({
  search: {
    type: String,
    default: '',
  },
  category: {
    type: String,
    default: 'All',
  },
  sortBy: {
    type: String,
    default: 'Terbaru',
  },
  categories: {
    type: Array,
    required: true,
  },
  sortOptions: {
    type: Array,
    required: true,
  },
  resultCount: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['update:search', 'update:category', 'update:sortBy'])
</script>

<template>
  <div class="flex flex-col gap-5">
    <!-- Top Search & Sort Bar -->
    <div class="flex flex-col md:flex-row gap-3.5 md:items-center justify-between">
      <div class="relative w-full md:max-w-md">
        <Search class="w-4 h-4 text-swiss-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          :value="search"
          @input="emit('update:search', $event.target.value)"
          placeholder="Cari judul proyek, teknologi, atau pembuat..."
          aria-label="Cari karya siswa"
          class="w-full min-h-[44px] pl-10 pr-10 bg-swiss-ground border border-swiss-ink/30 focus:border-swiss-ink rounded-[2px] text-sm text-swiss-ink placeholder:text-swiss-muted transition-colors"
        />
        <button
          v-if="search"
          type="button"
          @click="emit('update:search', '')"
          aria-label="Hapus pencarian"
          class="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-swiss-muted hover:text-swiss-ink cursor-pointer"
        >
          <X class="w-4 h-4" />
        </button>
      </div>

      <div class="flex items-center justify-between md:justify-end gap-4">
        <span class="font-mono text-xs font-medium text-swiss-muted tabular-nums">
          {{ String(resultCount).padStart(2, '0') }} HASIL
        </span>

        <SortDropdown
          :modelValue="sortBy"
          @update:modelValue="emit('update:sortBy', $event)"
          :options="sortOptions"
        />
      </div>
    </div>

    <!-- Discipline Filter Tabs -->
    <div
      v-if="categories.length > 1"
      role="tablist"
      aria-label="Filter kategori karya"
      class="pt-4 border-t border-swiss-hairline flex flex-wrap items-center gap-1.5"
    >
      <button
        v-for="cat in categories"
        :key="cat"
        type="button"
        role="tab"
        :aria-selected="category === cat"
        @click="emit('update:category', cat)"
        class="relative min-h-[38px] px-3.5 font-mono text-xs font-semibold uppercase tracking-[0.04em] rounded-[2px] border transition-colors cursor-pointer"
        :class="
          category === cat
            ? 'bg-swiss-ink text-white border-swiss-ink'
            : 'bg-swiss-ground text-swiss-body border-swiss-hairline hover:border-swiss-ink hover:text-swiss-ink'
        "
      >
        <span>{{ cat === 'All' ? 'Semua' : cat }}</span>
        <span
          v-if="category === cat"
          class="absolute inset-x-0 bottom-0 h-[2px] bg-swiss-crimson"
          aria-hidden="true"
        ></span>
      </button>
    </div>
  </div>
</template>
