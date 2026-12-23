<script setup>
import { ref, onMounted, computed } from 'vue'
import NavbarComponent from '@/components/NavbarComponent.vue'
import FooterComponent from '@/components/FooterComponent.vue'
import Hero from '../components/Hero.vue'
import FilterBar from '../components/FilterBar.vue'
import ProjectGrid from '../components/ProjectGrid.vue'
import { useProjectStore } from '../stores/useProjectStore.js'
import { useCategoryStore } from '@/stores/categories'
import { ProjectService } from '../services/project.service.js'
import { useSeoMeta } from '@/composables/useSeoMeta'

useSeoMeta({
  title: 'Galeri Karya Siswa',
  description: 'Kumpulan karya perangkat lunak nyata siswa Rekayasa Perangkat Lunak SMKS Antartika 1 Sidoarjo.',
  path: '/karya',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Galeri Karya Siswa RPL | SmartOneDev',
    url: 'https://smartonedev.smkantartika1sda.sch.id/karya',
    description:
      'Arsip karya perangkat lunak Web, Mobile, dan IoT siswa Rekayasa Perangkat Lunak SMKS Antartika 1 Sidoarjo.',
    isPartOf: { '@id': 'https://smartonedev.smkantartika1sda.sch.id/#website' },
  },
})

const projectStore = useProjectStore()
const categoryStore = useCategoryStore()

const search = ref('')
const selectedCategory = ref('All')
const sortBy = ref('Terbaru')

const sortOptions = ['Terbaru', 'Populer', 'Nama A-Z']

const categories = computed(() => {
  const categoryNames = categoryStore.categories.map((c) => c.name)
  return ['All', ...categoryNames]
})

const filteredProjects = computed(() => {
  return ProjectService.filterProjects(projectStore.projects, {
    search: search.value,
    category: selectedCategory.value,
    sortBy: sortBy.value,
  })
})

const openCollabCount = computed(() => {
  return projectStore.projects.filter((p) => Boolean(p.collab_open)).length
})

const resetFilters = () => {
  search.value = ''
  selectedCategory.value = 'All'
  sortBy.value = 'Terbaru'
}

onMounted(async () => {
  if (projectStore.projects.length === 0) {
    await projectStore.fetchProjects()
  }
  if (categoryStore.categories.length === 0) {
    await categoryStore.fetchCategories()
  }
})
</script>

<template>
  <div class="swiss-surface min-h-screen flex flex-col justify-between overflow-x-clip">
    <NavbarComponent />

    <main class="flex-grow pt-[70px] sm:pt-[78px]">
      <Hero
        :total-projects="projectStore.projects.length"
        :total-categories="Math.max(0, categories.length - 1)"
        :open-collab-count="openCollabCount"
      />

      <!-- Architectural Filter Toolbar Band -->
      <section class="bg-swiss-paper border-b border-swiss-ink/20 py-6">
        <div class="swiss-container">
          <FilterBar
            v-model:search="search"
            v-model:category="selectedCategory"
            v-model:sortBy="sortBy"
            :categories="categories"
            :sortOptions="sortOptions"
            :result-count="filteredProjects.length"
          />
        </div>
      </section>

      <!-- Project Archive Grid -->
      <section class="bg-swiss-ground py-12 sm:py-16 lg:py-20">
        <div class="swiss-container">
          <ProjectGrid
            :projects="filteredProjects"
            :isLoading="projectStore.isLoading"
            :hasActiveFilter="Boolean(search || selectedCategory !== 'All')"
            @reset="resetFilters"
          />
        </div>
      </section>
    </main>

    <FooterComponent />
  </div>
</template>
