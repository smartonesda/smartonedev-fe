<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight, ArrowUpRight, Copy, Check } from 'lucide-vue-next'
import { useBugReport } from '@/composables/useBugReport'

const { FORM_URL } = useBugReport()

// Verified live repository from SmartOneDev Learn Center (guidebooks.js)
const cloneCommand = 'git clone https://github.com/smartonesda/guidebook.git'
const copied = ref(false)

const copyCloneCommand = async () => {
  try {
    await navigator.clipboard.writeText(cloneCommand)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = false
  }
}

const workflowNotes = [
  {
    title: 'Alur Kerja Open Source',
    detail: 'Fork repositori, buat feature branch terpisah, dan ajukan pull request dengan dokumentasi perubahan yang jelas.',
  },
  {
    title: 'Code Review & Mentoring',
    detail: 'Guru pembimbing dan senior RPL meninjau struktur kode secara terbuka agar standar kualitas terjaga lintas angkatan.',
  },
  {
    title: 'Kolaborasi Lintas Peran',
    detail: 'Siswa berbagi peran antara desain antarmuka, frontend, backend, basis data, dan integrasi perangkat IoT.',
  },
]

const ecosystemLinks = [
  {
    label: 'Tracker Lomba RPL',
    scope: 'Kompetisi & LKS',
    description: 'Pantau jadwal, pendaftaran, dan perkembangan lomba siswa RPL.',
    to: '/tracker',
    external: false,
  },
  {
    label: 'Arsip Galeri Karya',
    scope: 'Portofolio Siswa',
    description: 'Telusuri dan saring seluruh karya Web, Mobile, dan IoT siswa.',
    to: '/karya',
    external: false,
  },
  {
    label: 'Organisasi GitHub',
    scope: 'github.com/smartonesda',
    description: 'Lihat repositori kode sumber, guidebook, dan proyek terbuka.',
    href: 'https://github.com/smartonesda',
    external: true,
  },
  {
    label: 'Laporkan Masalah',
    scope: 'Formulir Masukan',
    description: 'Kirim temuan bug atau usulan fitur untuk platform SmartOneDev.',
    href: FORM_URL,
    external: true,
  },
]
</script>

<template>
  <section id="kolaborasi" class="bg-swiss-ink text-white py-20 sm:py-24 lg:py-28 border-t border-swiss-ink scroll-mt-20">
    <div class="swiss-container">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        <!-- Left: Collaboration Narrative & Principles (6 cols) -->
        <div class="lg:col-span-6">
          <h2 class="font-display font-extrabold text-[clamp(1.9rem,3.6vw,3rem)] tracking-[-0.03em] leading-[1.04] text-white text-balance">
            Kolaborasi Terbuka di GitHub Sekolah.
          </h2>

          <p class="mt-5 text-[15.5px] sm:text-base leading-[1.65] text-swiss-dark-ink max-w-[52ch]">
            Kode tidak berhenti di komputer lab. Bergabunglah di organisasi GitHub SmartOneDev untuk ikut melengkapi guidebook, meninjau kode, dan membangun rekam jejak kontribusi nyata.
          </p>

          <!-- Clean Hairline-Divided Workflow List -->
          <div class="mt-9 border-t border-white/15 divide-y divide-white/15">
            <div v-for="item in workflowNotes" :key="item.title" class="py-5">
              <h3 class="font-display font-bold text-[17px] text-white">
                {{ item.title }}
              </h3>
              <p class="mt-1.5 text-[14px] leading-[1.6] text-swiss-dark-ink max-w-[52ch]">
                {{ item.detail }}
              </p>
            </div>
          </div>

          <div class="mt-8">
            <a
              href="https://github.com/smartonesda"
              target="_blank"
              rel="noopener noreferrer"
              class="swiss-btn-dark-primary"
            >
              <span>Buka github.com/smartonesda</span>
              <ArrowUpRight class="w-4 h-4" />
            </a>
          </div>
        </div>

        <!-- Right: Verified Guidebook Repo Quickstart + Real Platform Directory (6 cols) -->
        <div class="lg:col-span-6 flex flex-col gap-6">
          <!-- Copyable Verified Guidebook Repository Quickstart -->
          <div class="bg-swiss-dark-surface border border-white/15 p-5 sm:p-6">
            <div class="flex items-center justify-between gap-4 pb-3.5 border-b border-white/10">
              <span class="font-sans text-xs font-semibold text-swiss-dark-ink">
                Contoh Alur Kontribusi (Repo Guidebook)
              </span>
              <button
                type="button"
                @click="copyCloneCommand"
                class="inline-flex items-center gap-1.5 px-2.5 py-1 border border-white/20 font-sans text-xs font-medium text-white hover:bg-white hover:text-swiss-ink transition-colors cursor-pointer shrink-0"
              >
                <Check v-if="copied" class="w-3.5 h-3.5 text-emerald-400" />
                <Copy v-else class="w-3.5 h-3.5" />
                <span>{{ copied ? 'Tersalin' : 'Salin' }}</span>
              </button>
            </div>

            <pre class="mt-4 font-mono text-xs sm:text-[13px] leading-[1.75] text-swiss-dark-ink whitespace-pre-wrap break-all sm:whitespace-pre sm:break-normal"><code><span class="text-swiss-dark-crimson">$</span> {{ cloneCommand }}
<span class="text-swiss-dark-crimson">$</span> cd guidebook
<span class="text-swiss-dark-crimson">$</span> git checkout -b feat/materi-baru</code></pre>
          </div>

          <!-- Real Ecosystem Directory (Title Leads First — ZERO Eyebrows Above Titles) -->
          <div class="border-t border-b border-white/15 divide-y divide-white/15">
            <template v-for="entry in ecosystemLinks" :key="entry.label">
              <RouterLink
                v-if="!entry.external"
                :to="entry.to"
                class="py-5 px-2 -mx-2 flex items-center justify-between gap-4 hover:bg-white/[0.04] transition-colors group"
              >
                <div class="min-w-0">
                  <div class="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span class="font-display font-bold text-[16.5px] text-white group-hover:text-swiss-dark-crimson transition-colors">
                      {{ entry.label }}
                    </span>
                    <span class="font-sans text-xs text-swiss-dark-muted">
                      — {{ entry.scope }}
                    </span>
                  </div>
                  <p class="mt-1 text-[13.5px] text-swiss-dark-ink leading-snug">
                    {{ entry.description }}
                  </p>
                </div>
                <ArrowRight class="w-5 h-5 text-swiss-dark-muted group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0" />
              </RouterLink>

              <a
                v-else
                :href="entry.href"
                target="_blank"
                rel="noopener noreferrer"
                class="py-5 px-2 -mx-2 flex items-center justify-between gap-4 hover:bg-white/[0.04] transition-colors group"
              >
                <div class="min-w-0">
                  <div class="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span class="font-display font-bold text-[16.5px] text-white group-hover:text-swiss-dark-crimson transition-colors">
                      {{ entry.label }}
                    </span>
                    <span class="font-sans text-xs text-swiss-dark-muted">
                      — {{ entry.scope }}
                    </span>
                  </div>
                  <p class="mt-1 text-[13.5px] text-swiss-dark-ink leading-snug">
                    {{ entry.description }}
                  </p>
                </div>
                <ArrowUpRight class="w-5 h-5 text-swiss-dark-muted group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>
            </template>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
