<script setup>
import { RouterLink } from 'vue-router'
import { Github, Instagram, Phone, MapPin, Mail, ArrowUpRight } from 'lucide-vue-next'
import { useBugReport } from '@/composables/useBugReport'

const { FORM_URL } = useBugReport()

const navLinks = [
  { href: '/', label: 'Beranda', isRoute: true },
  { href: '/karya', label: 'Galeri Karya Siswa', isRoute: true },
  { href: '/learn', label: 'Learn Center Guidebooks', isRoute: true },
  { href: '/tracker', label: 'Tracker Kompetisi Lomba', isRoute: true },
  { href: '/#kolaborasi', label: 'Kolaborasi & GitHub', isRoute: false },
]
</script>

<template>
  <!-- SWISS COLOPHON FOOTER (All Public Routes) -->
  <footer class="bg-swiss-paper border-t border-swiss-ink text-swiss-body">
    <div class="swiss-container pt-14 pb-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        <!-- Brand & Bio (5 cols) -->
        <div class="lg:col-span-5 flex flex-col items-start">
          <RouterLink to="/" class="flex items-center gap-3 mb-4">
            <img
              src="/assets/images/smartone-mark-80.png"
              alt=""
              width="36"
              height="36"
              loading="lazy"
              decoding="async"
              aria-hidden="true"
              class="h-9 w-9 object-contain shrink-0"
            />
            <div class="flex flex-col">
              <span
                class="font-display font-extrabold text-[18px] tracking-[-0.03em] text-swiss-ink leading-none"
              >
                SmartOneDev
              </span>
              <span
                class="font-sans text-[10.5px] font-semibold uppercase tracking-[0.06em] text-swiss-muted mt-1 leading-none"
              >
                RPL — SMKS Antartika 1 Sidoarjo
              </span>
            </div>
          </RouterLink>

          <p class="text-sm leading-[1.65] text-swiss-body max-w-[40ch] mb-6">
            Ruang ekosistem siswa Rekayasa Perangkat Lunak untuk belajar teknologi modern, berbagi
            kode open-source, dan membangun portofolio produk digital nyata.
          </p>

          <div class="flex flex-wrap items-center gap-2">
            <a
              href="https://github.com/smartonesda"
              target="_blank"
              rel="noopener noreferrer"
              class="h-10 px-3.5 bg-swiss-ground border border-swiss-ink/25 hover:border-swiss-ink text-swiss-ink text-xs font-sans font-semibold inline-flex items-center gap-1.5 transition-colors"
              aria-label="GitHub SmartOneDev"
            >
              <Github class="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.instagram.com/rpl_smkantartika1sda/"
              target="_blank"
              rel="noopener noreferrer"
              class="h-10 px-3.5 bg-swiss-ground border border-swiss-ink/25 hover:border-swiss-ink text-swiss-ink text-xs font-sans font-semibold inline-flex items-center gap-1.5 transition-colors"
              aria-label="Instagram RPL SMKS Antartika 1 Sidoarjo"
            >
              <Instagram class="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>
            <a
              href="https://wa.me/6281293920187"
              target="_blank"
              rel="noopener noreferrer"
              class="h-10 px-3.5 bg-swiss-ground border border-swiss-ink/25 hover:border-swiss-ink text-swiss-ink text-xs font-sans font-semibold inline-flex items-center gap-1.5 transition-colors"
              aria-label="WhatsApp SmartOneDev"
            >
              <Phone class="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <!-- Platform Links (3 cols) -->
        <div class="lg:col-span-3">
          <h3
            class="font-display text-xs font-extrabold uppercase tracking-[0.06em] text-swiss-ink mb-4"
          >
            Eksplorasi Platform
          </h3>
          <ul class="space-y-2.5 text-sm">
            <li v-for="link in navLinks" :key="link.label">
              <RouterLink
                v-if="link.isRoute"
                :to="link.href"
                class="text-swiss-body hover:text-swiss-crimson transition-colors inline-flex items-center gap-1.5"
              >
                <span>{{ link.label }}</span>
                <ArrowUpRight class="w-3.5 h-3.5 text-swiss-muted" />
              </RouterLink>
              <a
                v-else
                :href="link.href"
                class="text-swiss-body hover:text-swiss-crimson transition-colors inline-flex items-center gap-1.5"
              >
                <span>{{ link.label }}</span>
              </a>
            </li>
            <li>
              <a
                :href="FORM_URL"
                target="_blank"
                rel="noopener noreferrer"
                class="text-swiss-body hover:text-swiss-crimson transition-colors inline-flex items-center gap-1.5"
              >
                <span>Laporkan Masalah</span>
                <ArrowUpRight class="w-3.5 h-3.5 text-swiss-muted" />
              </a>
            </li>
          </ul>
        </div>

        <!-- Campus & Contact Info (4 cols) -->
        <div class="lg:col-span-4">
          <h3
            class="font-display text-xs font-extrabold uppercase tracking-[0.06em] text-swiss-ink mb-4"
          >
            Kampus &amp; Informasi
          </h3>
          <ul class="space-y-3 text-sm">
            <li class="flex items-start gap-2.5">
              <MapPin class="w-4 h-4 text-swiss-crimson mt-0.5 shrink-0" />
              <span class="leading-relaxed text-swiss-body">
                Jl. Raya Siwalanpanji, Kec. Buduran, Kabupaten Sidoarjo, Jawa Timur 61252
              </span>
            </li>
            <li class="flex items-center gap-2.5">
              <Mail class="w-4 h-4 text-swiss-crimson shrink-0" />
              <a
                href="mailto:smks.antartika1.sda@gmail.com"
                class="text-swiss-ink hover:text-swiss-crimson underline decoration-swiss-hairline hover:decoration-swiss-crimson transition-colors"
              >
                smks.antartika1.sda@gmail.com
              </a>
            </li>
            <li class="pt-1 text-xs font-medium text-swiss-muted">
              Jurusan Rekayasa Perangkat Lunak (RPL)
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom Colophon Rule -->
    <div class="border-t border-swiss-hairline bg-swiss-ground">
      <div
        class="swiss-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-swiss-muted"
      >
        <p class="tabular-nums">&copy; 2026 SMKS Antartika 1 Sidoarjo. Hak Cipta Dilindungi.</p>
        <p>Dibuat oleh Tim SmartOneDev.</p>
      </div>
    </div>
  </footer>
</template>
