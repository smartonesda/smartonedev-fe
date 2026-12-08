<script setup>
import { RouterLink } from 'vue-router'
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-vue-next'
import guidebooksData from '@/modules/learn/data/guidebooks.js'

const featuredGuidebooks = guidebooksData.slice(0, 4)

const plateCode = (guide) => {
  const tech = String(guide.technology || '').toLowerCase()
  if (tech.includes('typescript')) return 'TS'
  if (tech.includes('html')) return 'HTML5'
  return String(guide.technology || 'DEV').slice(0, 5).toUpperCase()
}
</script>

<template>
  <section id="learn-preview" class="bg-swiss-ground py-16 sm:py-24 lg:py-28 scroll-mt-20">
    <div class="swiss-container">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <!-- Left Sticky Editorial Column (4 cols) -->
        <div class="lg:col-span-4 lg:sticky lg:top-28">
          <h2 class="font-display font-extrabold text-[clamp(1.85rem,3.2vw,2.65rem)] tracking-[-0.03em] leading-[1.05] text-swiss-ink text-balance">
            Learn Center &amp; Guidebook Resmi
          </h2>

          <p class="mt-4 text-[15.5px] leading-[1.65] text-swiss-body max-w-[38ch]">
            Materi pembelajaran terstruktur berbahasa Indonesia yang disusun tim RPL untuk membantu siswa menguasai dasar hingga praktik produksi perangkat lunak.
          </p>

          <div class="mt-7">
            <RouterLink to="/learn" class="swiss-btn-outline">
              <span>Lihat Semua Panduan</span>
              <ArrowRight class="w-4 h-4" />
            </RouterLink>
          </div>
        </div>

        <!-- Right Publication Ledger (8 cols) -->
        <div class="lg:col-span-8 border-t-2 border-swiss-ink divide-y divide-swiss-ink/25">
          <article
            v-for="(guide, idx) in featuredGuidebooks"
            :key="guide.id"
            class="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start group"
          >
            <!-- Unified Swiss Monograph Book-Jacket Plate (4 cols) -->
            <div class="sm:col-span-5 lg:col-span-4">
              <a
                :href="guide.url"
                target="_blank"
                rel="noopener noreferrer"
                class="block border border-swiss-ink bg-swiss-ink text-white aspect-[16/10] p-4 sm:p-5 flex flex-col justify-between transition-colors group-hover:border-swiss-crimson"
              >
                <div class="flex items-center justify-between gap-2 border-b border-white/15 pb-2.5">
                  <span class="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-swiss-dark-ink tabular-nums">
                    SERI {{ String(idx + 1).padStart(2, '0') }} · SMARTONEDEV
                  </span>
                  <span
                    class="w-2.5 h-2.5 shrink-0"
                    :class="idx === 0 ? 'bg-swiss-crimson' : 'bg-white'"
                    aria-hidden="true"
                  ></span>
                </div>

                <div class="pt-3">
                  <div class="font-display font-black text-[28px] sm:text-[32px] tracking-[-0.04em] leading-none text-white">
                    {{ plateCode(guide) }}
                  </div>
                  <div class="mt-2 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.05em] text-swiss-dark-muted">
                    <span>{{ guide.category }}</span>
                    <span class="tabular-nums">{{ guide.estimatedTime }}</span>
                  </div>
                </div>
              </a>
            </div>

            <!-- Publication Entry Details (8 cols — Title Leads, Metadata Below) -->
            <div class="sm:col-span-7 lg:col-span-8 flex flex-col justify-between gap-3.5">
              <div>
                <h3 class="font-display font-extrabold text-[22px] sm:text-[25px] tracking-[-0.02em] leading-[1.15] text-swiss-ink group-hover:text-swiss-crimson transition-colors flex items-baseline gap-2.5">
                  <span class="font-mono text-sm font-bold text-swiss-crimson tabular-nums shrink-0">
                    {{ String(idx + 1).padStart(2, '0') }} /
                  </span>
                  <a :href="guide.url" target="_blank" rel="noopener noreferrer">
                    {{ guide.title }}
                  </a>
                </h3>

                <div class="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11.5px] font-medium uppercase tracking-[0.05em] text-swiss-muted">
                  <span class="text-swiss-ink font-semibold">{{ guide.technology }}</span>
                  <span>·</span>
                  <span>{{ guide.level }}</span>
                  <span>·</span>
                  <span class="inline-flex items-center gap-1 tabular-nums">
                    <Clock class="w-3 h-3" />
                    {{ guide.estimatedTime }}
                  </span>
                </div>

                <p class="mt-3 text-[14.5px] sm:text-[15px] leading-[1.6] text-swiss-body max-w-[56ch]">
                  {{ guide.description }}
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-6 pt-1">
                <a
                  :href="guide.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 text-sm font-bold text-swiss-ink hover:text-swiss-crimson transition-colors"
                >
                  <span>Mulai Belajar</span>
                  <ArrowUpRight class="w-4 h-4" />
                </a>

                <a
                  :href="guide.repository"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 text-sm font-medium text-swiss-muted hover:text-swiss-ink underline decoration-swiss-hairline hover:decoration-swiss-ink transition-colors"
                >
                  <span>Repositori GitHub</span>
                  <ArrowUpRight class="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
