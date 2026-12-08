<script setup>
import { RouterLink } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <section class="bg-swiss-ground border-t-2 border-swiss-ink py-16 sm:py-20 lg:py-24">
    <div class="swiss-container">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center text-center lg:text-left">
        <div class="lg:col-span-7 flex flex-col items-center lg:items-start">
          <h2 class="font-display font-black uppercase text-[clamp(1.9rem,3.9vw,3.25rem)] tracking-[-0.032em] leading-[1.01] text-swiss-ink text-balance">
            Bangun. Berkolaborasi. Tunjukkan Karya.
          </h2>
          <p class="mt-4 text-[15.5px] leading-[1.6] text-swiss-body max-w-[54ch] mx-auto lg:mx-0">
            Mulai dari mempelajari guidebook terstruktur hingga mempublikasikan aplikasi nyata bersama jurusan Rekayasa Perangkat Lunak SMKS Antartika 1 Sidoarjo.
          </p>
        </div>

        <div class="lg:col-span-5 lg:border-l lg:border-swiss-ink/20 lg:pl-10 flex flex-col items-center lg:items-start justify-center gap-5">
          <div class="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 w-full sm:w-auto">
            <RouterLink to="/karya" class="swiss-btn-primary">
              <span>Jelajahi Galeri Karya</span>
              <ArrowRight class="w-4 h-4" />
            </RouterLink>

            <RouterLink to="/learn" class="swiss-btn-outline">
              <span>Buka Learn Center</span>
            </RouterLink>
          </div>

          <div class="pt-4 border-t border-swiss-hairline w-full flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-1.5 font-mono text-xs text-swiss-muted">
            <RouterLink to="/karya" class="hover:text-swiss-crimson transition-colors">/karya</RouterLink>
            <RouterLink to="/learn" class="hover:text-swiss-crimson transition-colors">/learn</RouterLink>
            <RouterLink to="/tracker" class="hover:text-swiss-crimson transition-colors">/tracker</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
