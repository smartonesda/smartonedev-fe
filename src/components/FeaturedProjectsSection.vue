<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-vue-next'
import { useProjectStore } from '@/modules/karya/stores/useProjectStore.js'
import { optimizeImageUrl, buildImageSrcset } from '@/utils/image.js'

const router = useRouter()
const projectStore = useProjectStore()

const fallbackProjects = [
  {
    id: 1,
    slug: 'smartone-learning-portal',
    title: 'SmartOne Learning Portal',
    description:
      'Portal pembelajaran terpadu untuk siswa RPL dengan modul kelas, repositori materi, submission tugas, dan pelacakan kompetensi.',
    category: 'Web App',
    image: null,
    tech: ['Vue.js 3', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Pinia'],
    author: 'Tim RPL Antartika',
    collab_open: true,
    featured: true,
    discipline: 'web',
  },
  {
    id: 2,
    slug: 'iot-smart-presensi-rfid',
    title: 'Smart Presensi RFID & IoT',
    description:
      'Sistem absensi berbasis ESP32 dan pembaca kartu RFID yang terintegrasi dengan bot Telegram serta dashboard pemantauan real-time.',
    category: 'IoT',
    image: null,
    tech: ['ESP32', 'C++', 'MQTT', 'Express.js'],
    author: 'Ahmad & Tim IoT',
    collab_open: true,
    featured: false,
    discipline: 'iot',
  },
  {
    id: 3,
    slug: 'antartika-mobile-guide',
    title: 'Antartika Mobile Student App',
    description:
      'Aplikasi mobile untuk informasi akademik, jadwal mata pelajaran, dan direktori karya siswa SMKS Antartika 1 Sidoarjo.',
    category: 'Mobile',
    image: null,
    tech: ['Flutter', 'Dart', 'REST API', 'Firebase'],
    author: 'Fajar Kurniawan',
    collab_open: false,
    featured: false,
    discipline: 'mobile',
  },
]

const disciplineOrder = [
  { id: 'web', label: 'Web App' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'iot', label: 'IoT' },
]

const activeFilter = ref('all')

const normalizeDiscipline = (project) => {
  if (project.discipline) return project.discipline
  const cat = String(project.category || '').toLowerCase()
  if (cat.includes('iot') || cat.includes('hardware') || cat.includes('system')) return 'iot'
  if (cat.includes('mobile') || cat.includes('android') || cat.includes('flutter')) return 'mobile'
  return 'web'
}

const sourceProjects = computed(() => {
  if (projectStore.projects && projectStore.projects.length > 0) {
    return projectStore.projects.slice(0, 6)
  }
  return fallbackProjects
})

const availableTabs = computed(() => {
  const counts = { all: sourceProjects.value.length, web: 0, mobile: 0, iot: 0 }
  for (const proj of sourceProjects.value) {
    const key = normalizeDiscipline(proj)
    counts[key] = (counts[key] || 0) + 1
  }
  const tabs = [{ id: 'all', label: 'Semua', count: counts.all }]
  for (const item of disciplineOrder) {
    if (counts[item.id] > 0) {
      tabs.push({ id: item.id, label: item.label, count: counts[item.id] })
    }
  }
  return tabs
})

const filteredProjects = computed(() => {
  if (activeFilter.value === 'all') {
    return sourceProjects.value.slice(0, 4)
  }
  return sourceProjects.value
    .filter((p) => normalizeDiscipline(p) === activeFilter.value)
    .slice(0, 4)
})

const projectKey = (project) => String(project?.slug || project?.id || '')
const expandedKey = ref(projectKey(fallbackProjects[0]))
const openedKeys = ref(new Set([expandedKey.value]))

watch(
  filteredProjects,
  (list) => {
    if (list.length > 0 && !list.some((p) => projectKey(p) === expandedKey.value)) {
      expandedKey.value = projectKey(list[0])
      openedKeys.value.add(expandedKey.value)
    }
  },
  { immediate: true }
)

watch(availableTabs, (tabs) => {
  if (!tabs.some((t) => t.id === activeFilter.value)) {
    activeFilter.value = 'all'
  }
})

const toggleRow = (project) => {
  const key = projectKey(project)
  const next = expandedKey.value === key ? '' : key
  expandedKey.value = next
  if (next) openedKeys.value.add(next)
}

const navigateToDetail = (project) => {
  if (!project) return
  sessionStorage.setItem('currentProject', JSON.stringify(project))
  router.push(`/project/${project.slug || project.id}`)
}

const formatIndex = (idx) => String(idx + 1).padStart(2, '0')

onMounted(async () => {
  if (projectStore.projects.length === 0) {
    try {
      await projectStore.fetchProjects()
    } catch {
      // Fallback curated list already active
    }
  }
})
</script>

<template>
  <section id="karya-preview" class="bg-swiss-paper border-b border-swiss-ink py-16 sm:py-20 lg:py-24 scroll-mt-20">
    <div class="swiss-container">
      <!-- Section Header + Live Discipline Filter -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b-2 border-swiss-ink">
        <div class="max-w-2xl">
          <h2 class="font-display font-extrabold text-[clamp(1.85rem,3.2vw,2.65rem)] tracking-[-0.03em] leading-[1.05] text-swiss-ink text-balance">
            Indeks Rilis Karya Siswa
          </h2>
          <p class="mt-3 text-[15px] sm:text-[15.5px] leading-[1.6] text-swiss-body max-w-[54ch]">
            Dokumentasi proyek digital yang dibangun siswa jurusan Rekayasa Perangkat Lunak SMKS Antartika 1 Sidoarjo.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <div
            v-if="availableTabs.length > 2"
            role="tablist"
            aria-label="Filter disiplin proyek"
            class="flex flex-wrap items-center gap-1.5"
          >
            <button
              v-for="tab in availableTabs"
              :key="tab.id"
              type="button"
              role="tab"
              :aria-selected="activeFilter === tab.id"
              @click="activeFilter = tab.id"
              class="relative min-h-[38px] px-3.5 font-mono text-xs font-semibold uppercase tracking-[0.04em] rounded-[2px] border transition-colors cursor-pointer inline-flex items-center gap-2"
              :class="[
                activeFilter === tab.id
                  ? 'bg-swiss-ink text-white border-swiss-ink'
                  : 'bg-swiss-ground text-swiss-body border-swiss-hairline hover:border-swiss-ink hover:text-swiss-ink'
              ]"
            >
              <span>{{ tab.label }}</span>
              <span
                class="tabular-nums text-[10.5px]"
                :class="activeFilter === tab.id ? 'text-swiss-dark-crimson' : 'text-swiss-muted'"
              >
                {{ String(tab.count).padStart(2, '0') }}
              </span>
              <span
                v-if="activeFilter === tab.id"
                class="absolute inset-x-0 bottom-0 h-[2px] bg-swiss-crimson"
                aria-hidden="true"
              ></span>
            </button>
          </div>
          <span
            v-else
            class="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-swiss-muted tabular-nums"
          >
            {{ String(filteredProjects.length).padStart(2, '0') }} Rilis Terpublikasi
          </span>

          <RouterLink to="/karya" class="swiss-btn-outline !min-h-[38px] !px-4 !text-xs">
            <span>Semua Karya</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </RouterLink>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="projectStore.isLoading && projectStore.projects.length === 0" class="divide-y divide-swiss-hairline py-2 min-h-[340px]">
        <div v-for="n in 2" :key="n" class="py-5 flex items-center gap-4">
          <div class="w-8 h-4 bg-swiss-hairline"></div>
          <div class="w-56 h-5 bg-swiss-hairline"></div>
        </div>
      </div>

      <!-- Live Release Ledger -->
      <div v-else class="divide-y divide-swiss-ink/20 border-b border-swiss-ink/20">
        <article
          v-for="(project, idx) in filteredProjects"
          :key="projectKey(project)"
          class="relative transition-colors"
        >
          <span
            class="absolute inset-x-0 top-0 h-[2px] bg-swiss-crimson transition-transform duration-200 origin-left pointer-events-none"
            :class="expandedKey === projectKey(project) ? 'scale-x-100' : 'scale-x-0'"
            aria-hidden="true"
          ></span>

          <button
            type="button"
            @click="toggleRow(project)"
            :aria-expanded="expandedKey === projectKey(project)"
            class="w-full text-left py-4 sm:py-[18px] px-1 flex items-center justify-between gap-4 group hover:bg-swiss-paper-hover/70 transition-colors cursor-pointer"
          >
            <div class="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-2.5 min-w-0 flex-1">
              <div class="flex items-baseline gap-2.5 min-w-0">
                <span class="font-mono text-sm sm:text-[15px] font-bold text-swiss-crimson tabular-nums shrink-0">
                  {{ formatIndex(idx) }} /
                </span>
                <span class="font-display font-bold text-[16px] sm:text-[18px] tracking-[-0.015em] text-swiss-ink group-hover:text-swiss-crimson transition-colors truncate">
                  {{ project.title }}
                </span>
              </div>

              <div class="hidden md:flex items-baseline gap-2.5 min-w-0 text-sm text-swiss-muted truncate">
                <span aria-hidden="true">—</span>
                <span class="font-mono text-[13px] text-swiss-body truncate">
                  {{ (project.tech || []).slice(0, 4).join(' · ') }}
                </span>
                <span aria-hidden="true">—</span>
                <span class="text-[14px] text-swiss-body shrink-0">
                  {{ project.author || 'Tim RPL Antartika' }}
                </span>
              </div>

              <div class="md:hidden pl-9 font-mono text-xs text-swiss-muted truncate">
                {{ project.category }} · {{ (project.tech || []).slice(0, 3).join(' · ') }}
              </div>
            </div>

            <ChevronDown
              class="w-5 h-5 shrink-0 transition-transform duration-200"
              :class="expandedKey === projectKey(project) ? 'rotate-180 text-swiss-crimson' : 'text-swiss-ink'"
            />
          </button>

          <div class="release-drawer" :data-open="expandedKey === projectKey(project)">
            <div class="release-drawer-inner">
              <div class="pt-1 pb-6 pl-1 sm:pl-10 pr-1 sm:pr-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div class="md:col-span-5 lg:col-span-4">
                  <div
                    @click="navigateToDetail(project)"
                    role="button"
                    tabindex="0"
                    :aria-label="`Lihat detail proyek ${project.title}`"
                    @keydown.enter="navigateToDetail(project)"
                    @keydown.space.prevent="navigateToDetail(project)"
                    class="border border-swiss-ink/30 bg-swiss-ground aspect-[16/10] w-full overflow-hidden relative cursor-pointer group/plate"
                  >
                    <img
                      v-if="project.image && (expandedKey === projectKey(project) || openedKeys.has(projectKey(project)))"
                      :src="optimizeImageUrl(project.image, { width: 660 })"
                      :srcset="buildImageSrcset(project.image, [400, 660, 760])"
                      sizes="(min-width: 1024px) 380px, (min-width: 768px) 40vw, 370px"
                      :alt="project.title"
                      width="640"
                      height="400"
                      class="w-full h-full object-cover object-top transition-transform duration-300 group-hover/plate:scale-[1.02]"
                      loading="lazy"
                      decoding="async"
                    />
                    <div
                      v-else-if="!project.image"
                      class="w-full h-full bg-swiss-ink text-white p-4 flex flex-col justify-between select-none"
                    >
                      <span class="font-mono text-[10px] font-bold uppercase text-swiss-dark-crimson">
                        {{ project.category }}
                      </span>
                      <div>
                        <div class="font-display font-bold text-base leading-snug">{{ project.title }}</div>
                        <div class="font-mono text-[10px] text-swiss-dark-muted mt-1">
                          {{ (project.tech || []).slice(0, 3).join(' · ') }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="md:col-span-7 lg:col-span-8 flex flex-col justify-between gap-3.5">
                  <div>
                    <div class="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                      <span
                        v-if="project.collab_open"
                        class="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.04em] text-swiss-teal"
                      >
                        <span class="w-2 h-2 rounded-full bg-swiss-teal"></span>
                        OPEN COLLAB
                      </span>
                      <span
                        v-else
                        class="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.04em] text-swiss-ink"
                      >
                        <span class="w-2 h-2 rounded-full bg-swiss-ink"></span>
                        RILIS AKTIF
                      </span>
                      <span class="text-swiss-muted">·</span>
                      <span class="text-swiss-body font-sans font-medium">{{ project.author || 'Tim RPL Antartika' }}</span>
                      <span class="text-swiss-muted">·</span>
                      <span class="text-swiss-muted uppercase">{{ project.category }}</span>
                    </div>

                    <p class="mt-3 text-[14.5px] sm:text-[15px] leading-[1.62] text-swiss-body max-w-[58ch] line-clamp-3">
                      {{ project.description }}
                    </p>

                    <p v-if="project.tech && project.tech.length" class="mt-2.5 md:hidden font-mono text-[11.5px] text-swiss-muted">
                      {{ project.tech.join(' · ') }}
                    </p>
                  </div>

                  <div class="pt-1 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      @click="navigateToDetail(project)"
                      class="inline-flex items-center gap-1.5 text-sm font-bold text-swiss-ink hover:text-swiss-crimson transition-colors cursor-pointer"
                    >
                      <span>Buka Detail Proyek</span>
                      <ArrowRight class="w-4 h-4" />
                    </button>

                    <RouterLink
                      to="/karya"
                      class="inline-flex items-center gap-1 text-sm font-medium text-swiss-muted hover:text-swiss-ink underline decoration-swiss-hairline hover:decoration-swiss-ink transition-colors"
                    >
                      <span>Lihat Semua Karya</span>
                      <ArrowUpRight class="w-3.5 h-3.5" />
                    </RouterLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
