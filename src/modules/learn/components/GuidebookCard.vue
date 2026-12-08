<script setup>
import { ArrowUpRight, Clock, Github } from 'lucide-vue-next'

const props = defineProps({
  guidebook: {
    type: Object,
    required: true,
  },
  index: {
    type: Number,
    default: 0,
  },
})

const plateCode = () => {
  const tech = String(props.guidebook.technology || '').toLowerCase()
  if (tech.includes('typescript')) return 'TS'
  if (tech.includes('html')) return 'HTML5'
  return String(props.guidebook.technology || 'DEV').slice(0, 5).toUpperCase()
}
</script>

<template>
  <article class="group relative flex flex-col h-full bg-swiss-ground border border-swiss-ink/25 hover:border-swiss-ink transition-colors">
    <!-- Crisp Top Signal Crimson Hover Indicator -->
    <span
      class="absolute inset-x-0 top-0 h-[2px] bg-swiss-crimson scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 z-10 pointer-events-none"
      aria-hidden="true"
    ></span>

    <!-- Unified Swiss Monograph Book-Jacket Cover Plate -->
    <a
      :href="guidebook.url"
      target="_blank"
      rel="noopener noreferrer"
      class="block aspect-[16/9] w-full bg-swiss-ink text-white p-6 sm:p-7 flex flex-col justify-between border-b border-swiss-ink"
    >
      <div class="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
        <span class="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-swiss-dark-ink tabular-nums">
          SERI {{ String(index + 1).padStart(2, '0') }} · SMARTONEDEV
        </span>
        <div class="flex items-center gap-2.5">
          <span
            v-if="guidebook.featured"
            class="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-swiss-dark-crimson"
          >
            PILIHAN UTAMA
          </span>
          <span
            class="w-2.5 h-2.5 shrink-0"
            :class="guidebook.featured ? 'bg-swiss-crimson' : 'bg-white'"
            aria-hidden="true"
          ></span>
        </div>
      </div>

      <div class="pt-4">
        <div class="font-display font-black text-[38px] sm:text-[46px] tracking-[-0.04em] leading-none text-white">
          {{ plateCode() }}
        </div>
        <div class="mt-3 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-swiss-dark-muted">
          <span>{{ guidebook.category }} · {{ guidebook.level }}</span>
          <span class="tabular-nums">{{ guidebook.estimatedTime }}</span>
        </div>
      </div>
    </a>

    <!-- Monograph Details Body (Title Leads First) -->
    <div class="flex flex-col flex-1 p-6 sm:p-7">
      <h2 class="font-display font-extrabold text-[22px] sm:text-[24px] tracking-[-0.02em] leading-[1.15] text-swiss-ink group-hover:text-swiss-crimson transition-colors flex items-baseline gap-2.5">
        <span class="font-mono text-sm font-bold text-swiss-crimson tabular-nums shrink-0">
          {{ String(index + 1).padStart(2, '0') }} /
        </span>
        <a :href="guidebook.url" target="_blank" rel="noopener noreferrer">
          {{ guidebook.title }}
        </a>
      </h2>

      <!-- Specification Line Below Title -->
      <div class="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11.5px] font-medium uppercase tracking-[0.05em] text-swiss-muted">
        <span class="font-semibold text-swiss-ink">{{ guidebook.technology }}</span>
        <span>·</span>
        <span>{{ guidebook.category }}</span>
        <span>·</span>
        <span>{{ guidebook.level }}</span>
        <span>·</span>
        <span class="inline-flex items-center gap-1 tabular-nums">
          <Clock class="w-3 h-3" />
          {{ guidebook.estimatedTime }}
        </span>
      </div>

      <p class="mt-3.5 text-[14.5px] leading-[1.65] text-swiss-body flex-1 max-w-[54ch]">
        {{ guidebook.description }}
      </p>

      <!-- Mechanical Swiss Actions -->
      <div class="mt-6 pt-5 border-t border-swiss-hairline grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a
          :href="guidebook.url"
          target="_blank"
          rel="noopener noreferrer"
          class="swiss-btn-primary w-full"
        >
          <span>Mulai Belajar</span>
          <ArrowUpRight class="w-4 h-4" />
        </a>

        <a
          :href="guidebook.repository"
          target="_blank"
          rel="noopener noreferrer"
          class="swiss-btn-outline w-full"
        >
          <Github class="w-4 h-4" />
          <span>Repositori</span>
          <ArrowUpRight class="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  </article>
</template>
