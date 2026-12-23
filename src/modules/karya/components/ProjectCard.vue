<script setup>
import { ArrowRight, Star } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import { optimizeImageUrl, buildImageSrcset } from '@/utils/image.js'

const router = useRouter()

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
  index: {
    type: Number,
    default: 0,
  },
})

const goToDetail = () => {
  sessionStorage.setItem('currentProject', JSON.stringify(props.project))
  router.push(`/project/${props.project.slug || props.project.id}`)
}
</script>

<template>
  <article
    @click="goToDetail"
    role="button"
    tabindex="0"
    @keydown.enter="goToDetail"
    class="group relative bg-swiss-ground border border-swiss-ink/20 hover:border-swiss-ink transition-colors cursor-pointer flex flex-col h-full"
  >
    <!-- Crisp Top Signal Crimson Hover Indicator -->
    <span
      class="absolute inset-x-0 top-0 h-[2px] bg-swiss-crimson scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 z-10 pointer-events-none"
      aria-hidden="true"
    ></span>

    <!-- Visual Plate (16:10) -->
    <div class="relative aspect-[16/10] w-full bg-swiss-ink border-b border-swiss-hairline overflow-hidden shrink-0">
      <img
        v-if="project.image"
        :src="optimizeImageUrl(project.image, { width: 720 })"
        :srcset="buildImageSrcset(project.image, [400, 640, 800])"
        sizes="(min-width: 1024px) 380px, (min-width: 768px) 46vw, 94vw"
        :alt="project.title"
        width="640"
        height="400"
        loading="lazy"
        decoding="async"
        class="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
      />

      <!-- Clean Typographic Plate Fallback -->
      <div
        v-else
        class="w-full h-full p-5 flex flex-col justify-between bg-swiss-ink text-white select-none"
      >
        <div class="flex items-center justify-between border-b border-white/15 pb-2.5">
          <span class="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-swiss-dark-crimson tabular-nums">
            {{ String(index + 1).padStart(2, '0') }} · {{ project.category || 'PROYEK' }}
          </span>
          <span class="w-2 h-2 bg-swiss-crimson inline-block"></span>
        </div>
        <div>
          <div class="font-display font-extrabold text-xl leading-tight line-clamp-2">
            {{ project.title }}
          </div>
          <div class="font-mono text-[11px] text-swiss-dark-muted mt-1.5 truncate">
            {{ (project.tech || []).slice(0, 3).join(' · ') }}
          </div>
        </div>
      </div>
    </div>

    <!-- Specification Body (Title Leads First) -->
    <div class="p-5 sm:p-6 flex flex-col flex-grow">
      <h2 class="font-display font-bold text-[19px] sm:text-[20px] tracking-[-0.02em] leading-[1.2] text-swiss-ink group-hover:text-swiss-crimson transition-colors line-clamp-1">
        {{ project.title }}
      </h2>

      <!-- Inline Metadata Line Below Title -->
      <div class="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.04em]">
        <span class="font-bold text-swiss-ink">{{ project.category || 'Web App' }}</span>
        <template v-if="project.collab_open">
          <span class="text-swiss-muted">·</span>
          <span class="inline-flex items-center gap-1.5 font-bold text-swiss-teal">
            <span class="w-1.5 h-1.5 rounded-full bg-swiss-teal"></span>
            OPEN COLLAB
          </span>
        </template>
        <template v-if="project.stars">
          <span class="text-swiss-muted">·</span>
          <span class="inline-flex items-center gap-1 text-swiss-muted tabular-nums">
            <Star class="w-3 h-3 text-swiss-ink" />
            {{ project.stars }}
          </span>
        </template>
      </div>

      <p class="mt-3 text-[14px] leading-[1.6] text-swiss-body line-clamp-2 flex-grow">
        {{ project.description }}
      </p>

      <!-- Inline Monospace Tech Stack (no pill chips) -->
      <div v-if="project.tech && project.tech.length" class="mt-4 font-mono text-[11.5px] text-swiss-muted truncate">
        {{ project.tech.slice(0, 4).join(' · ') }}
      </div>

      <!-- Footer Row -->
      <div class="mt-5 pt-4 border-t border-swiss-hairline flex items-center justify-between gap-3 text-xs">
        <span class="font-sans font-medium text-swiss-body truncate">
          {{ project.author || 'Tim RPL Antartika' }}
        </span>
        <span class="inline-flex items-center gap-1 font-sans font-bold text-swiss-ink group-hover:text-swiss-crimson transition-colors shrink-0">
          <span>Detail</span>
          <ArrowRight class="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  </article>
</template>
