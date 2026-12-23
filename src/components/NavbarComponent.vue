<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X, ArrowRight, ArrowUpRight } from 'lucide-vue-next'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const scrollProgress = ref(0)
const activeHomeAnchor = ref('beranda')
const route = useRoute()

const isHome = computed(() => route.path === '/')
const isKaryaActive = computed(() => route.path.startsWith('/karya') || route.path.startsWith('/project'))
const isTrackerActive = computed(() => route.path === '/tracker')
const isLearnActive = computed(() => route.path === '/learn')
const kolaborasiHref = computed(() => (isHome.value ? '#kolaborasi' : '/#kolaborasi'))

let ticking = false

const handleScroll = () => {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    const currentScrollY = Math.max(0, window.scrollY)
    isScrolled.value = currentScrollY > 16

    if (currentScrollY === 0) {
      scrollProgress.value = 0
      if (isHome.value) activeHomeAnchor.value = 'beranda'
      ticking = false
      return
    }

    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    scrollProgress.value = docHeight > 0 ? Math.min(100, Math.max(0, (currentScrollY / docHeight) * 100)) : 0

    if (isHome.value) {
      const ids = ['kolaborasi', 'tentang', 'learn-preview', 'karya-preview', 'beranda']
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 160) {
          activeHomeAnchor.value = id
          break
        }
      }
    }

    ticking = false
  })
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : ''
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  document.body.style.overflow = ''
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.style.overflow = ''
})
</script>

<template>
  <!-- SWISS RELEASE INDEX FIXED HEADER (All Public Routes) -->
  <header
    id="navbar"
    class="fixed top-0 inset-x-0 z-50 border-b border-swiss-ink transition-[background-color] duration-200"
    :class="isScrolled ? 'bg-swiss-ground/95 backdrop-blur-sm' : 'bg-swiss-ground'"
  >
    <div
      class="swiss-container flex items-center justify-between gap-3 transition-[height] duration-200"
      :class="isScrolled ? 'h-[60px] sm:h-[64px]' : 'h-[70px] sm:h-[78px]'"
    >
      <!-- Crisp Emblem + Architectural Brand Lockup -->
      <RouterLink
        to="/"
        class="flex items-center gap-2.5 sm:gap-3 group shrink-0 min-w-0"
      >
        <img
          src="/assets/images/smartone-mark-80.png"
          alt=""
          width="40"
          height="40"
          aria-hidden="true"
          class="h-8 sm:h-10 w-8 sm:w-10 object-contain shrink-0"
          fetchpriority="high"
          decoding="async"
        />
        <div class="flex flex-col min-w-0">
          <span class="font-display font-extrabold text-[17px] sm:text-[19px] tracking-[-0.03em] text-swiss-ink leading-none">
            SmartOneDev
          </span>
          <span class="font-sans text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.06em] uppercase text-swiss-muted mt-1 leading-none truncate">
            RPL — SMKS Antartika 1 Sidoarjo
          </span>
        </div>
      </RouterLink>

      <!-- Desktop Navigation & Utility GitHub Action -->
      <div class="hidden lg:flex items-center gap-7">
        <nav class="flex items-center gap-7" aria-label="Navigasi Utama">
          <RouterLink
            to="/karya"
            class="text-[14px] transition-colors py-1 relative"
            :class="isKaryaActive ? 'text-swiss-crimson font-bold' : 'text-swiss-ink font-medium hover:text-swiss-crimson'"
          >
            <span>Karya</span>
            <span
              v-if="isKaryaActive"
              class="absolute inset-x-0 -bottom-1 h-[2px] bg-swiss-crimson"
              aria-hidden="true"
            ></span>
          </RouterLink>

          <RouterLink
            to="/learn"
            class="text-[14px] transition-colors py-1 relative"
            :class="isLearnActive ? 'text-swiss-crimson font-bold' : 'text-swiss-ink font-medium hover:text-swiss-crimson'"
          >
            <span>Learn Center</span>
            <span
              v-if="isLearnActive"
              class="absolute inset-x-0 -bottom-1 h-[2px] bg-swiss-crimson"
              aria-hidden="true"
            ></span>
          </RouterLink>

          <RouterLink
            to="/tracker"
            class="text-[14px] transition-colors py-1 relative"
            :class="isTrackerActive ? 'text-swiss-crimson font-bold' : 'text-swiss-ink font-medium hover:text-swiss-crimson'"
          >
            <span>Tracker Lomba</span>
            <span
              v-if="isTrackerActive"
              class="absolute inset-x-0 -bottom-1 h-[2px] bg-swiss-crimson"
              aria-hidden="true"
            ></span>
          </RouterLink>

          <a
            :href="kolaborasiHref"
            class="text-[14px] transition-colors py-1 relative"
            :class="isHome && activeHomeAnchor === 'kolaborasi' ? 'text-swiss-crimson font-bold' : 'text-swiss-ink font-medium hover:text-swiss-crimson'"
          >
            <span>Kolaborasi</span>
            <span
              v-if="isHome && activeHomeAnchor === 'kolaborasi'"
              class="absolute inset-x-0 -bottom-1 h-[2px] bg-swiss-crimson"
              aria-hidden="true"
            ></span>
          </a>
        </nav>

        <a
          href="https://github.com/smartonesda"
          target="_blank"
          rel="noopener noreferrer"
          class="swiss-btn-outline !min-h-[40px] !px-4 !text-[13px]"
        >
          <span>GitHub</span>
          <ArrowUpRight class="w-3.5 h-3.5" />
        </a>
      </div>

      <!-- Mobile & Tablet Controls -->
      <div class="flex items-center gap-2 lg:hidden shrink-0">
        <a
          href="https://github.com/smartonesda"
          target="_blank"
          rel="noopener noreferrer"
          class="swiss-btn-outline !min-h-[40px] !px-3.5 !text-xs hidden sm:inline-flex"
        >
          <span>GitHub</span>
          <ArrowUpRight class="w-3.5 h-3.5" />
        </a>

        <button
          type="button"
          @click="toggleMobileMenu"
          class="w-11 h-11 flex items-center justify-center border border-swiss-ink bg-swiss-ground text-swiss-ink hover:bg-swiss-ink hover:text-white transition-colors cursor-pointer"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="swiss-mobile-nav"
          aria-label="Buka menu navigasi"
        >
          <Menu v-if="!isMobileMenuOpen" class="w-5 h-5" />
          <X v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Razor-Sharp 2px Scroll Progress Indicator on Bottom Edge -->
    <div
      v-if="scrollProgress > 0"
      class="absolute left-0 bottom-[-1px] h-[2px] bg-swiss-crimson transition-[width] duration-75 pointer-events-none"
      :style="{ width: `${scrollProgress}%` }"
      aria-hidden="true"
    ></div>

    <!-- Mobile Navigation Drawer -->
    <div
      v-if="isMobileMenuOpen"
      id="swiss-mobile-nav"
      class="lg:hidden bg-swiss-ground border-t border-swiss-ink border-b-2 border-b-swiss-ink max-h-[calc(100vh-64px)] overflow-y-auto"
    >
      <nav class="swiss-container py-4 flex flex-col" aria-label="Navigasi Mobile">
        <RouterLink
          to="/"
          @click="closeMobileMenu"
          class="min-h-[52px] flex items-center justify-between border-b border-swiss-hairline text-[15px] font-semibold transition-colors"
          :class="isHome ? 'text-swiss-crimson' : 'text-swiss-ink hover:text-swiss-crimson'"
        >
          <span>Beranda</span>
          <ArrowRight class="w-4 h-4 text-swiss-muted" />
        </RouterLink>
        <RouterLink
          to="/karya"
          @click="closeMobileMenu"
          class="min-h-[52px] flex items-center justify-between border-b border-swiss-hairline text-[15px] font-semibold transition-colors"
          :class="isKaryaActive ? 'text-swiss-crimson' : 'text-swiss-ink hover:text-swiss-crimson'"
        >
          <span>Galeri Karya</span>
          <ArrowRight class="w-4 h-4 text-swiss-muted" />
        </RouterLink>
        <RouterLink
          to="/learn"
          @click="closeMobileMenu"
          class="min-h-[52px] flex items-center justify-between border-b border-swiss-hairline text-[15px] font-semibold transition-colors"
          :class="isLearnActive ? 'text-swiss-crimson' : 'text-swiss-ink hover:text-swiss-crimson'"
        >
          <span>Learn Center</span>
          <ArrowRight class="w-4 h-4 text-swiss-muted" />
        </RouterLink>
        <RouterLink
          to="/tracker"
          @click="closeMobileMenu"
          class="min-h-[52px] flex items-center justify-between border-b border-swiss-hairline text-[15px] font-semibold transition-colors"
          :class="isTrackerActive ? 'text-swiss-crimson' : 'text-swiss-ink hover:text-swiss-crimson'"
        >
          <span>Tracker Lomba</span>
          <ArrowRight class="w-4 h-4 text-swiss-muted" />
        </RouterLink>
        <a
          :href="kolaborasiHref"
          @click="closeMobileMenu"
          class="min-h-[52px] flex items-center justify-between border-b border-swiss-hairline text-[15px] font-semibold text-swiss-ink hover:text-swiss-crimson"
        >
          <span>Kolaborasi &amp; GitHub</span>
          <ArrowRight class="w-4 h-4 text-swiss-muted" />
        </a>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 pb-2">
          <RouterLink to="/karya" @click="closeMobileMenu" class="swiss-btn-primary w-full">
            <span>Jelajahi Karya</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
          <a
            href="https://github.com/smartonesda"
            target="_blank"
            rel="noopener noreferrer"
            class="swiss-btn-outline w-full font-mono text-xs"
          >
            <span>github.com/smartonesda</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </a>
        </div>
      </nav>
    </div>
  </header>
</template>
