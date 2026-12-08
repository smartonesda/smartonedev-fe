<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  categories: {
    type: Array,
    required: true,
  },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div role="tablist" aria-label="Filter kategori guidebook" class="flex flex-wrap gap-1.5 items-center">
    <button
      v-for="cat in categories"
      :key="cat"
      type="button"
      role="tab"
      :aria-selected="modelValue === cat"
      @click="$emit('update:modelValue', cat)"
      class="relative min-h-[38px] px-3.5 font-mono text-xs font-semibold uppercase tracking-[0.04em] rounded-[2px] border transition-colors cursor-pointer"
      :class="
        modelValue === cat
          ? 'bg-swiss-ink text-white border-swiss-ink'
          : 'bg-swiss-ground text-swiss-body border-swiss-hairline hover:border-swiss-ink hover:text-swiss-ink'
      "
    >
      <span>{{ cat }}</span>
      <span
        v-if="modelValue === cat"
        class="absolute inset-x-0 bottom-0 h-[2px] bg-swiss-crimson"
        aria-hidden="true"
      ></span>
    </button>
  </div>
</template>
