<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { ArrowLeft, ArrowUpRight } from 'lucide-vue-next'
import { useSeoMeta } from '@/composables/useSeoMeta'
import { useBugReport } from '@/composables/useBugReport'

const router = useRouter()
const { FORM_URL } = useBugReport()
const isLoaded = ref(false)

useSeoMeta({
  title: 'Tracker Lomba',
  description:
    'Pantau dan lacak perkembangan kompetisi lomba siswa RPL SMKS Antartika 1 Sidoarjo bersama SmartOneDev.',
  path: '/tracker',
})

const goBack = () => {
  if (window.history.state && window.history.state.back) {
    router.back()
  } else {
    router.push('/')
  }
}
</script>

<template>
  <div class="swiss-surface h-dvh w-full flex flex-col overflow-hidden">
    <!-- Crisp Swiss Operate Top Bar -->
    <header class="shrink-0 z-20 bg-swiss-ground border-b border-swiss-ink">
      <div class="swiss-container h-[64px] flex items-center justify-between gap-4">
        <!-- Left: Back + Emblem + Surface Title -->
        <div class="flex items-center gap-3 sm:gap-4 min-w-0">
          <button
            type="button"
            @click="goBack"
            aria-label="Kembali"
            class="h-10 px-3 border border-swiss-ink/30 hover:border-swiss-ink bg-swiss-ground text-swiss-ink hover:bg-swiss-ink hover:text-white inline-flex items-center gap-2 text-xs font-bold transition-colors cursor-pointer shrink-0 rounded-[2px]"
          >
            <ArrowLeft class="w-4 h-4" />
            <span class="hidden sm:inline">Kembali</span>
          </button>

          <div class="h-5 w-px bg-swiss-hairline hidden sm:block"></div>

          <div class="flex items-center gap-2.5 min-w-0">
            <img
              src="/assets/images/smartone-mark-80.png"
              alt=""
              width="28"
              height="28"
              decoding="async"
              aria-hidden="true"
              class="w-7 h-7 object-contain shrink-0"
            />
            <div class="min-w-0">
              <h1 class="font-display font-extrabold text-[15px] sm:text-[17px] tracking-[-0.02em] text-swiss-ink leading-none truncate">
                Tracker Lomba RPL
              </h1>
              <p class="font-sans text-[11px] font-medium uppercase tracking-[0.06em] text-swiss-muted mt-1 leading-none hidden xs:block truncate">
                SmartOneDev · SMKS Antartika 1 Sidoarjo
              </p>
            </div>
          </div>
        </div>

        <!-- Right: Quick Platform Navigation + Report Issue -->
        <div class="flex items-center gap-3 sm:gap-5 shrink-0">
          <nav class="hidden md:flex items-center gap-5 text-[13px] font-medium text-swiss-body" aria-label="Navigasi Cepat">
            <RouterLink to="/" class="hover:text-swiss-crimson transition-colors">Beranda</RouterLink>
            <RouterLink to="/karya" class="hover:text-swiss-crimson transition-colors">Karya</RouterLink>
            <RouterLink to="/learn" class="hover:text-swiss-crimson transition-colors">Learn Center</RouterLink>
          </nav>

          <a
            :href="FORM_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="h-10 px-3.5 border border-swiss-ink/30 hover:border-swiss-crimson text-swiss-ink hover:text-swiss-crimson text-xs font-semibold inline-flex items-center gap-1.5 transition-colors rounded-[2px]"
          >
            <span>Laporkan Masalah</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>

    <!-- Embedded Live Tracker Workspace (Full Remaining Viewport Height) -->
    <main class="flex-1 min-h-0 relative w-full bg-swiss-paper overflow-hidden">
      <div
        v-if="!isLoaded"
        class="absolute inset-0 z-0 flex flex-col items-center justify-center gap-2.5 text-center px-4 pointer-events-none"
      >
        <div class="w-6 h-6 border-2 border-swiss-ink border-t-swiss-crimson rounded-full animate-spin"></div>
        <span class="font-mono text-xs uppercase tracking-[0.06em] text-swiss-muted">
          Memuat papan Tracker Lomba...
        </span>
      </div>

      <iframe
        src="https://script.google.com/macros/s/AKfycbw2tfDmyhh8kT9zzzud83Sbuif-3POkQDt9NWWAFerPxPZXs1ozSP_hP5fUJ04nPTTZbQ/exec"
        class="absolute inset-0 z-10 w-full h-full border-0 block"
        allow="fullscreen"
        title="Tracker Lomba SmartOneDev"
        @load="isLoaded = true"
      ></iframe>
    </main>
  </div>
</template>
