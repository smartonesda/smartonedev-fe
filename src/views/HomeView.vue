<script setup>
import { defineAsyncComponent, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import NavbarComponent from '@/components/NavbarComponent.vue'
import HeroSection from '@/components/HeroSection.vue'
import { useSeoMeta } from '@/composables/useSeoMeta'

// Load FeaturedProjectsSection before LearnSection so Desktop never flashes LearnSection above Karya
let featuredPromise = null
const loadFeaturedProjects = () => {
  if (!featuredPromise) {
    featuredPromise = import('@/components/FeaturedProjectsSection.vue')
  }
  return featuredPromise
}

const FeaturedProjectsSection = defineAsyncComponent(loadFeaturedProjects)
const LearnSection = defineAsyncComponent(() => import('@/components/LearnSection.vue'))
const TechMarquee = defineAsyncComponent(() => import('@/components/TechMarquee.vue'))
const AboutSection = defineAsyncComponent(() => import('@/components/AboutSection.vue'))
const CollaborationSection = defineAsyncComponent(
  () => import('@/components/CollaborationSection.vue'),
)
const FinalCtaSection = defineAsyncComponent(() => import('@/components/FinalCtaSection.vue'))
const FooterComponent = defineAsyncComponent(() => import('@/components/FooterComponent.vue'))

const TOTAL_STAGES = 6
const route = useRoute()
const mountStage = ref(route.hash ? TOTAL_STAGES : 0)

onMounted(() => {
  if (mountStage.value >= TOTAL_STAGES) return

  const advanceRemaining = () => {
    if (mountStage.value < TOTAL_STAGES) {
      mountStage.value += 1
      if (mountStage.value < TOTAL_STAGES) {
        setTimeout(advanceRemaining, 0)
      }
    }
  }

  // Wait until HeroSection has painted (rAF -> setTimeout), then mount FeaturedProjects strictly before LearnSection
  requestAnimationFrame(() => {
    setTimeout(() => {
      loadFeaturedProjects()
        .catch(() => {})
        .finally(() => {
          mountStage.value = 1
          setTimeout(advanceRemaining, 0)
        })
    }, 0)
  })
})

useSeoMeta({
  rawTitle: 'SmartOneDev — Ekosistem Developer Siswa RPL SMKS Antartika 1 Sidoarjo',
  description:
    'SmartOneDev adalah ruang publikasi karya perangkat lunak, guidebook belajar, dan kolaborasi open-source siswa Rekayasa Perangkat Lunak SMKS Antartika 1 Sidoarjo.',
  path: '/',
})
</script>

<template>
  <div class="swiss-surface min-h-screen flex flex-col overflow-x-clip">
    <NavbarComponent />

    <main class="flex-grow pt-[70px] sm:pt-[78px]">
      <HeroSection />
      <FeaturedProjectsSection v-if="mountStage >= 1" />
      <LearnSection v-if="mountStage >= 2" />
      <TechMarquee v-if="mountStage >= 3" />
      <AboutSection v-if="mountStage >= 4" />
      <CollaborationSection v-if="mountStage >= 5" />
      <FinalCtaSection v-if="mountStage >= 6" />
    </main>

    <FooterComponent v-if="mountStage >= 6" />
  </div>
</template>
