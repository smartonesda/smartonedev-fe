<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  Images,
  FolderGit,
  Star,
  Clock,
  Plus,
  Tag,
  ArrowUpRight,
  ExternalLink,
  Pencil
} from 'lucide-vue-next'
import { useGalleryStore } from '@/stores/gallery'

const galleryStore = useGalleryStore()
const isLoading = ref(true)

onMounted(async () => {
  isLoading.value = true
  await galleryStore.fetchProjects()
  isLoading.value = false
})

const stats = computed(() => [
  {
    icon: Images,
    label: 'Total Karya',
    value: galleryStore.projects.length,
    accentClass: 'text-swiss-crimson'
  },
  {
    icon: FolderGit,
    label: 'Repo Open Collab',
    value: galleryStore.projects.filter(p => p.collab_open).length,
    accentClass: 'text-swiss-teal'
  },
  {
    icon: Star,
    label: 'Total Stars',
    value: galleryStore.projects.reduce((acc, p) => acc + (p.stars || 0), 0),
    accentClass: 'text-swiss-ink'
  },
  {
    icon: Clock,
    label: 'Update Terakhir',
    value: getLastUpdate(),
    accentClass: 'text-swiss-ink'
  }
])

const recentProjects = computed(() => {
  return [...galleryStore.projects]
    .sort((a, b) => new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at))
    .slice(0, 5)
})

function getLastUpdate() {
  if (galleryStore.projects.length === 0) return '-'
  const sorted = [...galleryStore.projects].sort((a, b) =>
    new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at)
  )
  const lastDate = new Date(sorted[0]?.updated_at || sorted[0]?.created_at)
  const now = new Date()
  const diffDays = Math.floor((now - lastDate) / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Hari Ini'
  if (diffDays === 1) return 'Kemarin'
  if (diffDays < 7) return `${diffDays} hari lalu`
  return lastDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
}
</script>

<template>
  <div class="space-y-8">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-swiss-ink/15">
      <div>
        <h1 class="font-display text-[1.75rem] sm:text-[2rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-swiss-ink">
          Dashboard
        </h1>
        <p class="mt-1.5 text-sm text-swiss-body">
          Ringkasan indeks karya siswa, repositori kolaborasi, dan pembaruan konten SmartOneDev.
        </p>
      </div>

      <router-link to="/dashboard/gallery/create" class="swiss-btn-primary shrink-0 self-start sm:self-auto">
        <Plus class="w-4 h-4" />
        <span>Tambah Karya</span>
      </router-link>
    </div>

    <!-- KPI Ledger: Loading -->
    <section
      v-if="isLoading"
      aria-label="Memuat statistik"
      class="grid grid-cols-2 lg:grid-cols-4 gap-px bg-swiss-ink/15 border border-swiss-ink/15 border-t-2 border-t-swiss-ink"
    >
      <div v-for="n in 4" :key="n" class="bg-swiss-ground p-5 sm:p-6 space-y-3">
        <div class="h-3.5 w-24 bg-swiss-paper-hover animate-pulse"></div>
        <div class="h-8 w-20 bg-swiss-paper-hover animate-pulse"></div>
      </div>
    </section>

    <!-- KPI Ledger: Loaded -->
    <section
      v-else
      aria-label="Ringkasan statistik"
      class="grid grid-cols-2 lg:grid-cols-4 gap-px bg-swiss-ink/15 border border-swiss-ink/15 border-t-2 border-t-swiss-ink"
    >
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="bg-swiss-ground p-5 sm:p-6 flex flex-col justify-between gap-4"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[11px] uppercase tracking-[0.08em] text-swiss-muted">
            {{ stat.label }}
          </span>
          <component :is="stat.icon" class="w-4 h-4 shrink-0" :class="stat.accentClass" />
        </div>
        <p class="font-display text-[1.75rem] sm:text-[2rem] font-extrabold tracking-[-0.03em] leading-none text-swiss-ink tabular-nums">
          {{ stat.value }}
        </p>
      </div>
    </section>

    <!-- Quick Actions Strip -->
    <section aria-labelledby="quick-actions-heading">
      <div class="flex items-center justify-between mb-3">
        <h2 id="quick-actions-heading" class="font-display text-lg font-bold tracking-[-0.02em] text-swiss-ink">
          Aksi Cepat
        </h2>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-px bg-swiss-ink/15 border border-swiss-ink/15">
        <router-link
          to="/dashboard/gallery"
          class="bg-swiss-ground hover:bg-swiss-paper p-5 flex items-start justify-between gap-4 transition-colors group"
        >
          <div class="space-y-1">
            <div class="flex items-center gap-2 text-swiss-ink font-semibold text-sm">
              <Images class="w-4 h-4 text-swiss-crimson shrink-0" />
              <span>Kelola Galeri Karya</span>
            </div>
            <p class="text-xs text-swiss-muted leading-relaxed">
              Sunting, tinjau, atau hapus proyek yang terbit di arsip publik.
            </p>
          </div>
          <ArrowUpRight class="w-4 h-4 text-swiss-muted group-hover:text-swiss-ink shrink-0 mt-0.5 transition-colors" />
        </router-link>

        <router-link
          to="/dashboard/categories"
          class="bg-swiss-ground hover:bg-swiss-paper p-5 flex items-start justify-between gap-4 transition-colors group"
        >
          <div class="space-y-1">
            <div class="flex items-center gap-2 text-swiss-ink font-semibold text-sm">
              <Tag class="w-4 h-4 text-swiss-ink shrink-0" />
              <span>Kelola Kategori</span>
            </div>
            <p class="text-xs text-swiss-muted leading-relaxed">
              Atur klasifikasi disiplin proyek untuk filter galeri karya.
            </p>
          </div>
          <ArrowUpRight class="w-4 h-4 text-swiss-muted group-hover:text-swiss-ink shrink-0 mt-0.5 transition-colors" />
        </router-link>

        <a
          href="https://github.com/smartonesda"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-swiss-ground hover:bg-swiss-paper p-5 flex items-start justify-between gap-4 transition-colors group"
        >
          <div class="space-y-1">
            <div class="flex items-center gap-2 text-swiss-ink font-semibold text-sm">
              <FolderGit class="w-4 h-4 text-swiss-teal shrink-0" />
              <span>Buka GitHub Organisasi</span>
            </div>
            <p class="text-xs text-swiss-muted leading-relaxed">
              Pantau repositori publik dan kontribusi kode di smartonesda.
            </p>
          </div>
          <ExternalLink class="w-4 h-4 text-swiss-muted group-hover:text-swiss-ink shrink-0 mt-0.5 transition-colors" />
        </a>
      </div>
    </section>

    <!-- Recent Projects Index -->
    <section aria-labelledby="recent-projects-heading">
      <div class="flex items-center justify-between gap-4 mb-3">
        <h2 id="recent-projects-heading" class="font-display text-lg font-bold tracking-[-0.02em] text-swiss-ink">
          Karya Terbaru
        </h2>
        <router-link
          to="/dashboard/gallery"
          class="text-xs font-mono uppercase tracking-[0.08em] text-swiss-muted hover:text-swiss-crimson transition-colors"
        >
          Lihat Semua →
        </router-link>
      </div>

      <div v-if="isLoading" class="border border-swiss-ink/15 divide-y divide-swiss-ink/10">
        <div v-for="n in 3" :key="n" class="p-4 flex items-center justify-between gap-4">
          <div class="space-y-2 flex-1">
            <div class="h-4 w-48 bg-swiss-paper-hover animate-pulse"></div>
            <div class="h-3 w-32 bg-swiss-paper-hover animate-pulse"></div>
          </div>
          <div class="h-8 w-20 bg-swiss-paper-hover animate-pulse"></div>
        </div>
      </div>

      <div
        v-else-if="recentProjects.length === 0"
        class="border border-swiss-ink/20 bg-swiss-paper/60 p-8 text-center"
      >
        <p class="text-sm font-semibold text-swiss-ink">Belum ada karya yang terdaftar.</p>
        <p class="text-xs text-swiss-muted mt-1 mb-4">Tambahkan proyek siswa pertama untuk menampilkannya di galeri publik.</p>
        <router-link to="/dashboard/gallery/create" class="swiss-btn-primary">
          <Plus class="w-4 h-4" />
          <span>Tambah Karya Pertama</span>
        </router-link>
      </div>

      <div v-else class="border border-swiss-ink/20 border-t-2 border-t-swiss-ink divide-y divide-swiss-ink/15 bg-swiss-ground">
        <div
          v-for="(project, index) in recentProjects"
          :key="project.id"
          class="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-swiss-paper/70 transition-colors"
        >
          <div class="flex items-start sm:items-center gap-3.5 min-w-0">
            <span class="font-mono text-xs font-semibold text-swiss-crimson tabular-nums pt-0.5 sm:pt-0 shrink-0">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <div class="min-w-0">
              <p class="text-sm font-semibold text-swiss-ink truncate">
                {{ project.title }}
              </p>
              <div class="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[11px] text-swiss-muted">
                <span>{{ project.category }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ project.author || 'Tim RPL' }}</span>
                <template v-if="project.collab_open">
                  <span aria-hidden="true">·</span>
                  <span class="text-swiss-teal font-semibold">Open Collab</span>
                </template>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2 shrink-0 self-end sm:self-auto">
            <router-link
              v-if="project.slug"
              :to="`/project/${project.slug}`"
              class="min-h-[36px] px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-swiss-body border border-swiss-ink/20 rounded-[2px] hover:border-swiss-ink hover:text-swiss-ink transition-colors"
            >
              <span>Publik</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </router-link>
            <router-link
              :to="`/dashboard/gallery/edit/${project.id}`"
              class="min-h-[36px] px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-swiss-ink bg-swiss-paper border border-swiss-ink/25 rounded-[2px] hover:bg-swiss-ink hover:text-white hover:border-swiss-ink transition-colors"
            >
              <Pencil class="w-3.5 h-3.5" />
              <span>Edit</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
