<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import NavbarComponent from '@/components/NavbarComponent.vue'
import FooterComponent from '@/components/FooterComponent.vue'
import GuidebookCard from '../components/GuidebookCard.vue'
import SearchBar from '../components/SearchBar.vue'
import CategoryFilter from '../components/CategoryFilter.vue'
import SortDropdown from '../components/SortDropdown.vue'
import { GuidebookService } from '../services/guidebook.service.js'
import guidebooksRaw from '../data/guidebooks.js'
import { useSeoMeta } from '@/composables/useSeoMeta'
import { BookOpen } from 'lucide-vue-next'

useSeoMeta({
  title: 'Learn Center',
  description: 'Kumpulan guidebook resmi SmartOneDev untuk membantu siswa RPL belajar teknologi modern secara terstruktur.',
  path: '/learn',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Learn Center & Guidebook Resmi | SmartOneDev',
    url: 'https://smartonedev.smkantartika1sda.sch.id/learn',
    description:
      'Kumpulan panduan pemrograman berbahasa Indonesia (TypeScript, HTML5) oleh jurusan RPL SMKS Antartika 1 Sidoarjo.',
    isPartOf: { '@id': 'https://smartonedev.smkantartika1sda.sch.id/#website' },
  },
})

const search = ref('')
const selectedCategory = ref('Semua')
const sortBy = ref('Featured')
const guidebooks = ref([])
const isLoading = ref(true)

// Honest dynamic category list built from published guidebooks
const categories = computed(() => {
  const published = guidebooksRaw.filter((g) => g.published)
  const unique = Array.from(new Set(published.map((g) => g.category).filter(Boolean)))
  return ['Semua', ...unique]
})

const sortOptions = ['Featured', 'Newest', 'Alphabet']

const fetchGuidebooks = async () => {
  isLoading.value = true
  try {
    guidebooks.value = await GuidebookService.queryGuidebooks({
      search: search.value,
      category: selectedCategory.value,
      sortBy: sortBy.value,
    })
  } catch (error) {
    console.error('Failed to retrieve guidebook records:', error)
  } finally {
    isLoading.value = false
  }
}

const resetFilters = () => {
  search.value = ''
  selectedCategory.value = 'Semua'
  sortBy.value = 'Featured'
}

watch([search, selectedCategory, sortBy], () => {
  fetchGuidebooks()
})

onMounted(() => {
  fetchGuidebooks()
})
</script>

<template>
  <div class="swiss-surface min-h-screen flex flex-col justify-between overflow-x-clip">
    <NavbarComponent />

    <main class="flex-grow pt-[70px] sm:pt-[78px]">
      <!-- Swiss Editorial Header -->
      <header class="bg-swiss-ground border-b-2 border-swiss-ink">
        <div class="swiss-container py-10 sm:py-14 lg:py-16">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-end text-center lg:text-left">
            <div class="lg:col-span-7 flex flex-col items-center lg:items-start">
              <h1 class="font-display font-black uppercase text-swiss-ink tracking-[-0.035em] leading-[0.96] text-[clamp(2.05rem,4.2vw,3.65rem)]">
                Learn Center<br />
                <span class="inline-block bg-swiss-crimson text-white px-2.5 sm:px-3 py-0.5 rounded-[2px] leading-[1.02] mt-1.5 whitespace-nowrap">
                  Guidebook Resmi.
                </span>
              </h1>
            </div>

            <div class="lg:col-span-5 flex flex-col items-center lg:items-start gap-6">
              <p class="text-[15px] sm:text-[15.5px] leading-[1.62] text-swiss-body max-w-[46ch] mx-auto lg:mx-0">
                Kumpulan panduan pemrograman berbahasa Indonesia yang disusun terbuka oleh jurusan RPL SMKS Antartika 1 Sidoarjo — terhubung langsung ke repositori GitHub.
              </p>

              <dl class="pt-5 border-t border-swiss-hairline w-full max-w-md lg:max-w-none mx-auto lg:mx-0 grid grid-cols-3 text-center lg:text-left">
                <div class="px-2 sm:px-4 lg:pl-0 lg:pr-5">
                  <dt class="font-sans text-xs font-medium text-swiss-muted">Panduan</dt>
                  <dd class="mt-1 font-display font-black text-[22px] sm:text-[26px] tracking-[-0.03em] text-swiss-ink tabular-nums leading-none">
                    {{ String(guidebooksRaw.filter((g) => g.published).length).padStart(2, '0') }}
                  </dd>
                </div>
                <div class="border-l border-swiss-hairline px-2 sm:px-4 lg:px-5">
                  <dt class="font-sans text-xs font-medium text-swiss-muted">Bahasa</dt>
                  <dd class="mt-1 font-display font-black text-[20px] sm:text-[24px] tracking-[-0.03em] text-swiss-ink leading-none">
                    ID
                  </dd>
                </div>
                <div class="border-l border-swiss-hairline px-2 sm:px-4 lg:pl-5 lg:pr-0">
                  <dt class="font-sans text-xs font-medium text-swiss-muted">Lisensi</dt>
                  <dd class="mt-1 font-display font-black text-[20px] sm:text-[24px] tracking-[-0.03em] text-swiss-crimson leading-none">
                    Open
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </header>

      <!-- Architectural Search, Category & Sort Toolbar -->
      <section class="bg-swiss-paper border-b border-swiss-ink/20 py-6">
        <div class="swiss-container flex flex-col gap-5">
          <div class="flex flex-col md:flex-row gap-3.5 md:items-center justify-between">
            <SearchBar v-model="search" />

            <div class="flex items-center justify-between md:justify-end gap-4">
              <span class="font-mono text-xs font-medium text-swiss-muted tabular-nums">
                {{ String(guidebooks.length).padStart(2, '0') }} PANDUAN
              </span>
              <SortDropdown v-model="sortBy" :options="sortOptions" />
            </div>
          </div>

          <div v-if="categories.length > 1" class="pt-4 border-t border-swiss-hairline">
            <CategoryFilter v-model="selectedCategory" :categories="categories" />
          </div>
        </div>
      </section>

      <!-- Guidebooks Catalog Workspace -->
      <section class="bg-swiss-ground py-12 sm:py-16 lg:py-20">
        <div class="swiss-container">
          <!-- Loading State -->
          <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div v-for="n in 2" :key="n" class="border border-swiss-hairline bg-swiss-ground animate-pulse">
              <div class="aspect-[16/9] bg-swiss-paper border-b border-swiss-hairline"></div>
              <div class="p-6 space-y-3">
                <div class="h-6 w-2/3 bg-swiss-hairline"></div>
                <div class="h-4 w-full bg-swiss-paper"></div>
                <div class="h-4 w-4/5 bg-swiss-paper"></div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div
            v-else-if="guidebooks.length === 0"
            class="border border-swiss-ink/25 bg-swiss-paper py-16 px-6 text-center flex flex-col items-center"
          >
            <div class="w-12 h-12 border border-swiss-ink/25 bg-swiss-ground flex items-center justify-center mb-5 text-swiss-muted">
              <BookOpen class="w-5 h-5" />
            </div>
            <h2 class="font-display font-bold text-xl text-swiss-ink">Panduan Tidak Ditemukan</h2>
            <p class="mt-2 text-sm text-swiss-body max-w-md leading-relaxed">
              Belum ada guidebook yang cocok dengan kata kunci atau kategori yang dipilih.
            </p>
            <button
              type="button"
              @click="resetFilters"
              class="mt-6 swiss-btn-outline !min-h-[40px] !px-5 !text-xs"
            >
              Reset Pencarian &amp; Filter
            </button>
          </div>

          <!-- Monograph Guidebook Grid -->
          <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <GuidebookCard
              v-for="(guide, idx) in guidebooks"
              :key="guide.id"
              :guidebook="guide"
              :index="idx"
            />
          </div>
        </div>
      </section>
    </main>

    <FooterComponent />
  </div>
</template>
