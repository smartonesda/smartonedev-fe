<script setup>
import { defineAsyncComponent } from 'vue'
import NavbarComponent from '@/components/NavbarComponent.vue'
import HeroSection from '@/components/HeroSection.vue'
import FeaturedProjectsSection from '@/components/FeaturedProjectsSection.vue'
import { useSeoMeta } from '@/composables/useSeoMeta'

// Below-fold sections loaded asynchronously for crisp initial render
const LearnSection = defineAsyncComponent(() => import('@/components/LearnSection.vue'))
const TechMarquee = defineAsyncComponent(() => import('@/components/TechMarquee.vue'))
const AboutSection = defineAsyncComponent(() => import('@/components/AboutSection.vue'))
const CollaborationSection = defineAsyncComponent(() => import('@/components/CollaborationSection.vue'))
const FinalCtaSection = defineAsyncComponent(() => import('@/components/FinalCtaSection.vue'))
const FooterComponent = defineAsyncComponent(() => import('@/components/FooterComponent.vue'))

useSeoMeta({
  title: 'Beranda — Ekosistem Developer Siswa RPL',
  description:
    'SmartOneDev adalah ruang publikasi karya perangkat lunak, guidebook belajar, dan kolaborasi open-source siswa Rekayasa Perangkat Lunak SMKS Antartika 1 Sidoarjo.',
  path: '/',
})
</script>

<template>
  <div class="swiss-surface min-h-screen flex flex-col justify-between overflow-x-clip">
    <NavbarComponent />

    <main class="flex-grow pt-[70px] sm:pt-[78px]">
      <HeroSection />
      <FeaturedProjectsSection />
      <LearnSection />
      <TechMarquee />
      <AboutSection />
      <CollaborationSection />
      <FinalCtaSection />
    </main>

    <FooterComponent />
  </div>
</template>
