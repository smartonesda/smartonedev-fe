<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGalleryStore } from '@/stores/gallery'
import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
  AlertTriangle,
  Star,
  ArrowUpRight,
  Search,
  Check,
  X,
  Images
} from 'lucide-vue-next'

const router = useRouter()
const galleryStore = useGalleryStore()

const searchQuery = ref('')
const isDeleteModalOpen = ref(false)
const isDeleting = ref(false)
const projectToDelete = ref(null)

// Toast notification
const toast = ref({ show: false, message: '', type: 'success' })
const showToast = (message, type = 'success') => {
  toast.value = { show: true, message, type }
  setTimeout(() => {
    toast.value.show = false
  }, 4000)
}

onMounted(() => {
  galleryStore.fetchProjects()
})

const filteredProjects = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return galleryStore.projects
  return galleryStore.projects.filter((project) => {
    const title = (project.title || '').toLowerCase()
    const author = (project.author || '').toLowerCase()
    const category = (project.category || '').toLowerCase()
    return title.includes(q) || author.includes(q) || category.includes(q)
  })
})

const goToCreate = () => {
  router.push('/dashboard/gallery/create')
}

const goToEdit = (project) => {
  router.push(`/dashboard/gallery/edit/${project.id}`)
}

const openDeleteModal = (project) => {
  projectToDelete.value = project
  isDeleteModalOpen.value = true
}

const closeDeleteModal = () => {
  isDeleteModalOpen.value = false
  projectToDelete.value = null
}

const confirmDelete = async () => {
  if (projectToDelete.value) {
    const deletedTitle = projectToDelete.value.title
    isDeleting.value = true
    try {
      await galleryStore.deleteProject(projectToDelete.value.id)
      closeDeleteModal()
      showToast(`"${deletedTitle}" berhasil dihapus.`, 'success')
    } catch (error) {
      console.error('Error deleting project:', error)
      showToast('Gagal menghapus karya. Coba lagi.', 'error')
    } finally {
      isDeleting.value = false
    }
  }
}
</script>

<template>
  <div class="space-y-6">
    <!-- Toast Notification -->
    <Teleport to="body">
      <Transition name="toast">
        <div
          v-if="toast.show"
          role="status"
          class="fixed top-5 right-5 z-50 max-w-sm bg-swiss-ink text-white border border-swiss-ink border-l-[4px] px-4 py-3.5 flex items-center gap-3"
          :class="toast.type === 'success' ? 'border-l-swiss-teal' : 'border-l-swiss-crimson'"
        >
          <Check v-if="toast.type === 'success'" class="w-4 h-4 text-emerald-400 shrink-0" />
          <AlertTriangle v-else class="w-4 h-4 text-swiss-dark-crimson shrink-0" />
          <span class="text-sm font-medium leading-snug flex-1">{{ toast.message }}</span>
          <button
            type="button"
            @click="toast.show = false"
            aria-label="Tutup notifikasi"
            class="p-1 text-swiss-dark-muted hover:text-white transition-colors"
          >
            <X class="w-4 h-4" />
          </button>
        </div>
      </Transition>
    </Teleport>

    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-6 border-b border-swiss-ink/15">
      <div>
        <h1 class="font-display text-[1.75rem] sm:text-[2rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-swiss-ink">
          Galeri Karya
        </h1>
        <p class="mt-1.5 text-sm text-swiss-body">
          Kelola daftar proyek dan karya siswa yang terbit di arsip SmartOneDev.
        </p>
      </div>
      <button type="button" @click="goToCreate" class="swiss-btn-primary shrink-0">
        <Plus class="w-4 h-4" />
        <span>Tambah Karya</span>
      </button>
    </div>

    <!-- Search & Count Toolbar -->
    <div
      v-if="!galleryStore.isLoading && galleryStore.projects.length > 0"
      class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div class="relative w-full sm:max-w-sm">
        <Search class="w-4 h-4 text-swiss-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Cari judul, pembuat, atau kategori..."
          class="w-full min-h-[42px] pl-10 pr-4 py-2 bg-swiss-ground border border-swiss-ink/25 rounded-[2px] text-sm text-swiss-ink placeholder:text-swiss-muted focus:outline-none focus:border-swiss-ink focus:ring-1 focus:ring-swiss-ink transition-colors"
        />
      </div>
      <p class="font-mono text-xs uppercase tracking-[0.08em] text-swiss-muted tabular-nums">
        Menampilkan {{ filteredProjects.length }} dari {{ galleryStore.projects.length }} karya
      </p>
    </div>

    <!-- Loading Skeleton Grid -->
    <div v-if="galleryStore.isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div v-for="n in 6" :key="n" class="border border-swiss-ink/15 bg-swiss-ground">
        <div class="aspect-[16/10] bg-swiss-paper-hover animate-pulse"></div>
        <div class="p-5 space-y-3">
          <div class="h-5 w-3/4 bg-swiss-paper-hover animate-pulse"></div>
          <div class="h-3.5 w-full bg-swiss-paper-hover animate-pulse"></div>
          <div class="h-3.5 w-2/3 bg-swiss-paper-hover animate-pulse"></div>
        </div>
      </div>
    </div>

    <!-- Empty State: No projects at all -->
    <div
      v-else-if="galleryStore.projects.length === 0"
      class="border border-swiss-ink/20 border-t-2 border-t-swiss-ink bg-swiss-paper/60 px-6 py-16 text-center"
    >
      <div class="w-12 h-12 mx-auto mb-4 border border-swiss-ink/20 bg-swiss-ground flex items-center justify-center text-swiss-muted">
        <Images class="w-6 h-6" />
      </div>
      <h2 class="font-display text-lg font-bold text-swiss-ink">Belum ada karya yang ditambahkan</h2>
      <p class="mt-1.5 text-sm text-swiss-body max-w-md mx-auto mb-6">
        Tambahkan proyek siswa pertama untuk menampilkannya di beranda dan galeri publik.
      </p>
      <button type="button" @click="goToCreate" class="swiss-btn-primary">
        <Plus class="w-4 h-4" />
        <span>Tambah Karya Pertama</span>
      </button>
    </div>

    <!-- Empty Search Results -->
    <div
      v-else-if="filteredProjects.length === 0"
      class="border border-swiss-ink/20 bg-swiss-paper/60 px-6 py-12 text-center"
    >
      <p class="text-sm font-semibold text-swiss-ink">Tidak ada karya yang cocok dengan "{{ searchQuery }}".</p>
      <button
        type="button"
        @click="searchQuery = ''"
        class="mt-4 swiss-btn-outline"
      >
        Reset Pencarian
      </button>
    </div>

    <!-- Projects Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <article
        v-for="project in filteredProjects"
        :key="project.id"
        class="border border-swiss-ink/20 bg-swiss-ground hover:border-swiss-ink transition-colors flex flex-col"
      >
        <!-- Thumbnail Plate -->
        <div class="aspect-[16/10] bg-swiss-ink relative overflow-hidden border-b border-swiss-ink/15">
          <img
            v-if="project.image"
            :src="project.image"
            :alt="project.title"
            class="w-full h-full object-cover"
          />
          <div
            v-else
            class="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-swiss-ink text-white"
          >
            <span class="font-mono text-[11px] uppercase tracking-[0.14em] text-swiss-dark-muted">
              {{ project.category || 'PROYEK RPL' }}
            </span>
            <span class="mt-1 font-display text-xl font-extrabold tracking-tight line-clamp-1">
              {{ project.title }}
            </span>
          </div>

          <!-- Category Tag -->
          <div class="absolute top-2.5 left-2.5">
            <span class="inline-block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] px-2 py-1 bg-swiss-ink/90 text-white border border-white/15">
              {{ project.category }}
            </span>
          </div>

          <!-- Collab Status Tag -->
          <div v-if="project.collab_open" class="absolute top-2.5 right-2.5">
            <span class="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] px-2 py-1 bg-swiss-teal text-white">
              <span class="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true"></span>
              Open Collab
            </span>
          </div>
        </div>

        <!-- Card Content -->
        <div class="p-5 flex-1 flex flex-col">
          <h2 class="font-display text-base font-bold tracking-[-0.015em] text-swiss-ink line-clamp-1">
            {{ project.title }}
          </h2>
          <p class="mt-1.5 text-sm text-swiss-body line-clamp-2 leading-relaxed flex-1">
            {{ project.description }}
          </p>

          <!-- Tech Stack Ledger -->
          <p
            v-if="project.tech?.length"
            class="mt-4 font-mono text-[11px] text-swiss-muted truncate"
          >
            {{ project.tech.slice(0, 3).join(' · ') }}<span v-if="project.tech.length > 3"> · +{{ project.tech.length - 3 }}</span>
          </p>

          <!-- Author & Stars -->
          <div class="mt-4 pt-3.5 border-t border-swiss-ink/10 flex items-center justify-between gap-3 text-xs">
            <span class="font-medium text-swiss-body truncate">{{ project.author || 'Tim RPL' }}</span>
            <span class="inline-flex items-center gap-1 font-mono font-semibold text-swiss-ink tabular-nums shrink-0">
              <Star class="w-3.5 h-3.5 text-swiss-crimson" />
              {{ project.stars || 0 }}
            </span>
          </div>
        </div>

        <!-- Always-Visible Action Strip -->
        <div
          class="border-t border-swiss-ink/15 bg-swiss-paper/70 grid divide-x divide-swiss-ink/15"
          :class="project.slug ? 'grid-cols-3' : 'grid-cols-2'"
        >
          <button
            type="button"
            @click="goToEdit(project)"
            class="min-h-[42px] px-3 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-swiss-ink hover:bg-swiss-ink hover:text-white transition-colors"
          >
            <Pencil class="w-3.5 h-3.5" />
            <span>Edit</span>
          </button>

          <router-link
            v-if="project.slug"
            :to="`/project/${project.slug}`"
            class="min-h-[42px] px-3 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-swiss-body hover:bg-swiss-paper-hover hover:text-swiss-ink transition-colors"
          >
            <span>Lihat</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </router-link>

          <button
            type="button"
            @click="openDeleteModal(project)"
            class="min-h-[42px] px-3 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-swiss-crimson hover:bg-swiss-crimson hover:text-white transition-colors"
          >
            <Trash2 class="w-3.5 h-3.5" />
            <span>Hapus</span>
          </button>
        </div>
      </article>
    </div>

    <!-- Delete Confirmation Modal -->
    <Teleport to="body">
      <div
        v-if="isDeleteModalOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-project-title"
      >
        <div class="absolute inset-0 bg-swiss-ink/65" @click="closeDeleteModal"></div>
        <div class="relative bg-swiss-ground border-2 border-swiss-ink border-t-[4px] border-t-swiss-crimson w-full max-w-md p-6 sm:p-7">
          <div class="flex items-start gap-3.5">
            <div class="w-10 h-10 bg-swiss-crimson-tint border border-swiss-crimson/30 flex items-center justify-center shrink-0">
              <AlertTriangle class="w-5 h-5 text-swiss-crimson" />
            </div>
            <div class="min-w-0">
              <h3 id="delete-project-title" class="font-display text-lg font-bold text-swiss-ink">
                Hapus Karya?
              </h3>
              <p class="mt-1.5 text-sm text-swiss-body leading-relaxed">
                Anda yakin ingin menghapus <strong class="text-swiss-ink">{{ projectToDelete?.title }}</strong>?
                Tindakan ini tidak dapat dibatalkan.
              </p>
            </div>
          </div>

          <div class="mt-6 pt-5 border-t border-swiss-ink/15 flex items-center justify-end gap-3">
            <button
              type="button"
              @click="closeDeleteModal"
              class="swiss-btn-outline"
            >
              Batal
            </button>
            <button
              type="button"
              @click="confirmDelete"
              :disabled="isDeleting"
              class="swiss-btn-primary disabled:opacity-50"
            >
              <Loader2 v-if="isDeleting" class="w-4 h-4 animate-spin" />
              <Trash2 v-else class="w-4 h-4" />
              <span>{{ isDeleting ? 'Menghapus...' : 'Hapus Karya' }}</span>
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
