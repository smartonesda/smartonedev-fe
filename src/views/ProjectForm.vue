<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useGalleryStore } from '@/stores/gallery'
import { useCategoryStore } from '@/stores/categories'
import axios from 'axios'
import {
  ArrowLeft,
  Save,
  Loader2,
  Plus,
  X,
  Trash2,
  Upload,
  Globe,
  Smartphone,
  Gamepad2,
  Cpu,
  Layout,
  BookOpen,
  Image as ImageIcon,
  KeyRound,
  Eye,
  EyeOff,
  Check,
  AlertTriangle
} from 'lucide-vue-next'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
const route = useRoute()
const router = useRouter()
const galleryStore = useGalleryStore()
const categoryStore = useCategoryStore()

const isEditing = computed(() => route.params.id !== undefined)
const pageTitle = computed(() => (isEditing.value ? 'Edit Karya' : 'Tambah Karya Baru'))

const isLoading = ref(false)
const isSubmitting = ref(false)
const isUploading = ref(false)
const isUploadingScreenshot = ref(false)
const uploadError = ref('')
const screenshotError = ref('')
const imagePreview = ref('')
const originalImage = ref('')

// Toast notification
const toast = ref({ show: false, message: '', type: 'success' })
const showToast = (message, type = 'success') => {
  toast.value = { show: true, message, type }
  setTimeout(() => {
    toast.value.show = false
  }, 4000)
}

const formData = ref({
  title: '',
  category: 'Web App',
  description: '',
  image: '',
  screenshots: [],
  story: { problem: '', solution: '', impact: '' },
  timeline: [],
  team: [],
  tech: [],
  author: '',
  stars: 0,
  collab_open: false,
  bg_gradient: 'from-red-600 to-red-900',
  icon: 'globe',
  github_url: '',
  demo_url: '',
  login_credentials: []
})

const techInput = ref('')
const screenshotUrlInput = ref('')
const screenshotCaptionInput = ref('')

// Team inputs
const teamNameInput = ref('')
const teamRoleInput = ref('')

// Timeline inputs
const timelineDateInput = ref('')
const timelineEventInput = ref('')
const timelineDescInput = ref('')

// Credential inputs
const credLabelInput = ref('')
const credUsernameInput = ref('')
const credPasswordInput = ref('')
const credNoteInput = ref('')
const showCredPassword = ref(false)

// Categories from store
const categories = computed(() => categoryStore.categories.map((c) => c.name))
const gradients = [
  { value: 'from-red-600 to-red-900', label: 'Crimson Dark', swatch: '#b31221' },
  { value: 'from-red-500 to-stone-900', label: 'Crimson Carbon', swatch: '#0e1116' },
  { value: 'from-amber-600 to-red-900', label: 'Amber Crimson', swatch: '#b45309' },
  { value: 'from-orange-600 to-red-800', label: 'Vermilion', swatch: '#d6192a' },
  { value: 'from-red-500 to-amber-700', label: 'Signal Rust', swatch: '#c2410c' },
  { value: 'from-stone-700 to-red-900', label: 'Slate Ink', swatch: '#374151' }
]
const icons = [
  { value: 'globe', label: 'Web', icon: Globe },
  { value: 'smartphone', label: 'Mobile', icon: Smartphone },
  { value: 'gamepad-2', label: 'Game', icon: Gamepad2 },
  { value: 'cpu', label: 'IoT', icon: Cpu },
  { value: 'layout', label: 'Layout', icon: Layout },
  { value: 'book-open', label: 'Book', icon: BookOpen }
]

// Load project data if editing
onMounted(async () => {
  isLoading.value = true

  try {
    await categoryStore.fetchCategories()

    if (isEditing.value) {
      await galleryStore.fetchProjects()
      const project = galleryStore.projects.find((p) => p.id === route.params.id)
      if (project) {
        formData.value = {
          ...project,
          tech: Array.isArray(project.tech) ? [...project.tech] : [],
          screenshots: Array.isArray(project.screenshots) ? [...project.screenshots] : [],
          story: project.story || { problem: '', solution: '', impact: '' },
          timeline: Array.isArray(project.timeline) ? [...project.timeline] : [],
          team: Array.isArray(project.team) ? [...project.team] : [],
          login_credentials: Array.isArray(project.login_credentials) ? [...project.login_credentials] : []
        }
        imagePreview.value = project.image || ''
        originalImage.value = project.image || ''
      }
    } else if (categories.value.length > 0 && !categories.value.includes(formData.value.category)) {
      formData.value.category = categories.value[0]
    }
  } catch (error) {
    console.error('Error loading:', error)
  } finally {
    isLoading.value = false
  }
})

// Tech stack functions
const addTech = () => {
  if (techInput.value.trim() && !formData.value.tech.includes(techInput.value.trim())) {
    formData.value.tech.push(techInput.value.trim())
    techInput.value = ''
  }
}

const removeTech = (tech) => {
  formData.value.tech = formData.value.tech.filter((t) => t !== tech)
}

// Screenshot functions
const addScreenshot = () => {
  if (screenshotUrlInput.value.trim()) {
    if (!formData.value.screenshots) formData.value.screenshots = []
    formData.value.screenshots.push({
      url: screenshotUrlInput.value.trim(),
      caption: screenshotCaptionInput.value.trim() || 'Screenshot'
    })
    screenshotUrlInput.value = ''
    screenshotCaptionInput.value = ''
    screenshotError.value = ''
  }
}

// Detect images managed by backend storage (Cloudinary)
const isManagedStorageUrl = (url) => {
  if (!url || typeof url !== 'string') return false
  return url.includes('res.cloudinary.com') || url.includes('cloudinary.com')
}

const extractFilenameFromUrl = (url) => {
  const cleanUrl = url.split('?')[0]
  const urlParts = cleanUrl.split('/')
  return urlParts[urlParts.length - 1]
}

const removeScreenshot = async (index) => {
  const screenshot = formData.value.screenshots[index]

  if (isManagedStorageUrl(screenshot?.url)) {
    try {
      const filename = extractFilenameFromUrl(screenshot.url)
      const token = localStorage.getItem('token')
      await axios.delete(`${API_URL}/gallery/image/${encodeURIComponent(filename)}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
    } catch (error) {
      console.error('Failed to delete image from storage:', error)
    }
  }

  formData.value.screenshots.splice(index, 1)
}

// Team functions
const addTeamMember = () => {
  if (teamNameInput.value.trim()) {
    if (!formData.value.team) formData.value.team = []
    formData.value.team.push({
      name: teamNameInput.value.trim(),
      role: teamRoleInput.value.trim() || 'Member',
      avatar: null
    })
    teamNameInput.value = ''
    teamRoleInput.value = ''
  }
}

const removeTeamMember = (index) => {
  formData.value.team.splice(index, 1)
}

// Timeline functions
const addTimelineEvent = () => {
  if (timelineDateInput.value.trim() && timelineEventInput.value.trim()) {
    if (!formData.value.timeline) formData.value.timeline = []
    formData.value.timeline.push({
      date: timelineDateInput.value.trim(),
      event: timelineEventInput.value.trim(),
      description: timelineDescInput.value.trim() || ''
    })
    timelineDateInput.value = ''
    timelineEventInput.value = ''
    timelineDescInput.value = ''
  }
}

const removeTimelineEvent = (index) => {
  formData.value.timeline.splice(index, 1)
}

// Upload functions
const uploadImage = async (event) => {
  const file = event.target.files?.[0]
  if (!file) return

  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    uploadError.value = 'Format tidak didukung (gunakan JPG, PNG, GIF, atau WebP).'
    return
  }
  if (file.size > 5 * 1024 * 1024) {
    uploadError.value = 'Ukuran file maksimal 5MB.'
    return
  }

  isUploading.value = true
  uploadError.value = ''

  try {
    if (isManagedStorageUrl(formData.value.image)) {
      try {
        const oldFilename = extractFilenameFromUrl(formData.value.image)
        const token = localStorage.getItem('token')
        await axios.delete(`${API_URL}/gallery/image/${encodeURIComponent(oldFilename)}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      } catch (e) {
        console.error('Failed to delete old image:', e)
      }
    }

    const formDataUpload = new FormData()
    formDataUpload.append('image', file)
    const token = localStorage.getItem('token')

    const response = await axios.post(`${API_URL}/gallery/upload`, formDataUpload, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${token}`
      }
    })

    if (response.data.success) {
      formData.value.image = response.data.data.url
      imagePreview.value = response.data.data.url
    }
  } catch (error) {
    uploadError.value = 'Upload gagal. Periksa koneksi lalu coba lagi.'
  } finally {
    isUploading.value = false
  }
}

const uploadScreenshot = async (event) => {
  const file = event.target.files?.[0]
  if (!file) return

  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    screenshotError.value = 'Format tidak didukung.'
    return
  }

  isUploadingScreenshot.value = true
  screenshotError.value = ''

  try {
    const formDataUpload = new FormData()
    formDataUpload.append('image', file)
    const token = localStorage.getItem('token')

    const response = await axios.post(`${API_URL}/gallery/upload`, formDataUpload, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${token}`
      }
    })

    if (response.data.success) {
      if (!formData.value.screenshots) formData.value.screenshots = []
      formData.value.screenshots.push({
        url: response.data.data.url,
        caption: screenshotCaptionInput.value.trim() || `Screenshot ${formData.value.screenshots.length + 1}`
      })
      screenshotCaptionInput.value = ''
    }
  } catch (error) {
    screenshotError.value = 'Upload screenshot gagal.'
  } finally {
    isUploadingScreenshot.value = false
  }
}

// Submit form
const handleSubmit = async () => {
  if (!formData.value.title?.trim()) {
    showToast('Judul wajib diisi.', 'error')
    return
  }
  if (!formData.value.category) {
    showToast('Kategori wajib dipilih.', 'error')
    return
  }
  if (!formData.value.description?.trim()) {
    showToast('Deskripsi wajib diisi.', 'error')
    return
  }
  if (!formData.value.author?.trim()) {
    showToast('Author/Tim wajib diisi.', 'error')
    return
  }

  isSubmitting.value = true
  try {
    if (isEditing.value && isManagedStorageUrl(originalImage.value)) {
      if (formData.value.image !== originalImage.value) {
        try {
          const oldFilename = extractFilenameFromUrl(originalImage.value)
          const token = localStorage.getItem('token')
          await axios.delete(`${API_URL}/gallery/image/${encodeURIComponent(oldFilename)}`, {
            headers: { Authorization: `Bearer ${token}` }
          })
        } catch (e) {
          console.error('Failed to cleanup old image:', e)
        }
      }
    }

    if (isEditing.value) {
      await galleryStore.updateProject(formData.value.id, formData.value)
      showToast('Karya berhasil diperbarui.', 'success')
    } else {
      await galleryStore.createProject(formData.value)
      showToast('Karya berhasil ditambahkan.', 'success')
    }
    setTimeout(() => {
      router.push('/dashboard/gallery')
    }, 1500)
  } catch (error) {
    console.error('Error saving:', error)
    showToast('Gagal menyimpan karya. Coba lagi.', 'error')
  } finally {
    isSubmitting.value = false
  }
}

const goBack = () => {
  router.push('/dashboard/gallery')
}

// Login Credentials functions
const addCredential = () => {
  if (!credUsernameInput.value.trim() || !credPasswordInput.value.trim()) return
  if (!formData.value.login_credentials) formData.value.login_credentials = []
  formData.value.login_credentials.push({
    label: credLabelInput.value.trim() || 'Demo Account',
    username: credUsernameInput.value.trim(),
    password: credPasswordInput.value.trim(),
    note: credNoteInput.value.trim()
  })
  credLabelInput.value = ''
  credUsernameInput.value = ''
  credPasswordInput.value = ''
  credNoteInput.value = ''
  showCredPassword.value = false
}

const removeCredential = (index) => {
  formData.value.login_credentials.splice(index, 1)
}
</script>

<template>
  <div class="max-w-4xl space-y-6">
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
    <div class="flex items-start gap-4 pb-6 border-b border-swiss-ink/15">
      <button
        type="button"
        @click="goBack"
        aria-label="Kembali ke Galeri Karya"
        class="w-11 h-11 rounded-[2px] border border-swiss-ink/25 bg-swiss-ground hover:bg-swiss-ink hover:text-white hover:border-swiss-ink text-swiss-ink flex items-center justify-center transition-colors shrink-0"
      >
        <ArrowLeft class="w-4 h-4" />
      </button>
      <div class="min-w-0">
        <h1 class="font-display text-[1.75rem] sm:text-[2rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-swiss-ink">
          {{ pageTitle }}
        </h1>
        <p class="mt-1.5 text-sm text-swiss-body">
          Lengkapi metadata proyek, dokumentasi media, cerita pengembangan, dan akun demo di bawah ini.
        </p>
      </div>
    </div>

    <!-- Loading Skeleton -->
    <div v-if="isLoading" class="space-y-5">
      <div v-for="n in 3" :key="n" class="border border-swiss-ink/15 border-t-2 border-t-swiss-ink bg-swiss-ground p-6 space-y-4">
        <div class="h-5 w-44 bg-swiss-paper-hover animate-pulse"></div>
        <div class="h-11 w-full bg-swiss-paper-hover animate-pulse"></div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="h-11 bg-swiss-paper-hover animate-pulse"></div>
          <div class="h-11 bg-swiss-paper-hover animate-pulse"></div>
        </div>
      </div>
    </div>

    <!-- Main Form -->
    <form v-else @submit.prevent="handleSubmit" class="space-y-6">
      <!-- 01. Basic Information -->
      <section class="border border-swiss-ink/20 border-t-2 border-t-swiss-ink bg-swiss-ground p-5 sm:p-7">
        <h2 class="flex items-center gap-3 pb-4 mb-6 border-b border-swiss-ink/15 font-display text-lg font-bold tracking-[-0.02em] text-swiss-ink">
          <span class="font-mono text-xs font-bold text-swiss-crimson tabular-nums">01</span>
          <span>Informasi Dasar</span>
        </h2>

        <div class="space-y-5">
          <div>
            <label for="project-title" class="block text-sm font-semibold text-swiss-ink mb-2">
              Judul Project <span class="text-swiss-crimson">*</span>
            </label>
            <input
              id="project-title"
              v-model="formData.title"
              type="text"
              required
              class="swiss-input"
              placeholder="Contoh: ChillFinance — Aplikasi Tabungan Siswa"
            />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label for="project-category" class="block text-sm font-semibold text-swiss-ink mb-2">
                Kategori <span class="text-swiss-crimson">*</span>
              </label>
              <select
                id="project-category"
                v-model="formData.category"
                class="swiss-input"
              >
                <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
              </select>
            </div>
            <div>
              <label for="project-author" class="block text-sm font-semibold text-swiss-ink mb-2">
                Author / Tim <span class="text-swiss-crimson">*</span>
              </label>
              <input
                id="project-author"
                v-model="formData.author"
                type="text"
                class="swiss-input"
                placeholder="Nama siswa atau tim pembuat..."
              />
            </div>
          </div>

          <div>
            <label for="project-description" class="block text-sm font-semibold text-swiss-ink mb-2">
              Deskripsi Singkat <span class="text-swiss-crimson">*</span>
            </label>
            <textarea
              id="project-description"
              v-model="formData.description"
              rows="4"
              class="swiss-textarea"
              placeholder="Jelaskan fungsi utama, target pengguna, dan keunikan proyek ini..."
            ></textarea>
          </div>
        </div>
      </section>

      <!-- 02. Media & Screenshots -->
      <section class="border border-swiss-ink/20 border-t-2 border-t-swiss-ink bg-swiss-ground p-5 sm:p-7">
        <h2 class="flex items-center gap-3 pb-4 mb-6 border-b border-swiss-ink/15 font-display text-lg font-bold tracking-[-0.02em] text-swiss-ink">
          <span class="font-mono text-xs font-bold text-swiss-crimson tabular-nums">02</span>
          <span>Media &amp; Gambar</span>
        </h2>

        <div class="space-y-6">
          <!-- Main Image -->
          <div>
            <label class="block text-sm font-semibold text-swiss-ink mb-2">Gambar Utama (Thumbnail)</label>
            <div class="flex flex-col sm:flex-row gap-4">
              <div class="w-full sm:w-56 aspect-[16/10] bg-swiss-paper border border-swiss-ink/20 overflow-hidden shrink-0">
                <img
                  v-if="imagePreview"
                  :src="imagePreview"
                  alt="Preview gambar utama"
                  class="w-full h-full object-cover"
                />
                <div v-else class="w-full h-full flex flex-col items-center justify-center gap-1.5 text-swiss-muted">
                  <ImageIcon class="w-6 h-6" />
                  <span class="font-mono text-[11px] uppercase tracking-[0.1em]">Belum ada gambar</span>
                </div>
              </div>

              <div class="flex-1 space-y-3 min-w-0">
                <input
                  v-model="formData.image"
                  type="url"
                  class="swiss-input font-mono text-xs"
                  placeholder="https://example.com/image.jpg"
                  @input="imagePreview = formData.image"
                />

                <div class="flex items-center gap-3">
                  <div class="flex-1 h-px bg-swiss-ink/15"></div>
                  <span class="font-mono text-[11px] uppercase tracking-[0.1em] text-swiss-muted">atau upload</span>
                  <div class="flex-1 h-px bg-swiss-ink/15"></div>
                </div>

                <label
                  class="min-h-[44px] px-4 py-2.5 flex items-center justify-center gap-2 w-full bg-swiss-paper hover:bg-swiss-ink hover:text-white text-swiss-ink border border-swiss-ink/30 rounded-[2px] text-sm font-semibold cursor-pointer transition-colors"
                  :class="{ 'opacity-50 pointer-events-none': isUploading }"
                >
                  <Loader2 v-if="isUploading" class="w-4 h-4 animate-spin" />
                  <Upload v-else class="w-4 h-4" />
                  <span>{{ isUploading ? 'Mengunggah...' : 'Upload File Gambar (Max 5MB)' }}</span>
                  <input
                    type="file"
                    accept="image/*"
                    class="hidden"
                    @change="uploadImage"
                    :disabled="isUploading"
                  />
                </label>
                <p v-if="uploadError" class="text-xs font-medium text-swiss-crimson">{{ uploadError }}</p>
              </div>
            </div>
          </div>

          <!-- Screenshots Carousel -->
          <div class="pt-5 border-t border-swiss-ink/15">
            <div class="flex items-center justify-between mb-3">
              <label class="text-sm font-semibold text-swiss-ink">Screenshots Carousel</label>
              <span class="font-mono text-xs text-swiss-muted tabular-nums">
                {{ formData.screenshots?.length || 0 }} file
              </span>
            </div>

            <!-- Existing Screenshots Grid -->
            <div
              v-if="formData.screenshots?.length > 0"
              class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4"
            >
              <div
                v-for="(ss, idx) in formData.screenshots"
                :key="idx"
                class="relative aspect-video bg-swiss-ink border border-swiss-ink/20 overflow-hidden"
              >
                <img :src="ss.url" :alt="ss.caption" class="w-full h-full object-cover" />
                <button
                  type="button"
                  @click="removeScreenshot(idx)"
                  :aria-label="`Hapus screenshot ${ss.caption}`"
                  class="absolute top-1.5 right-1.5 w-7 h-7 rounded-[2px] bg-swiss-crimson hover:bg-swiss-ink text-white flex items-center justify-center transition-colors"
                >
                  <Trash2 class="w-3.5 h-3.5" />
                </button>
                <div class="absolute bottom-0 inset-x-0 bg-swiss-ink/85 px-2 py-1 text-[11px] font-mono text-white truncate">
                  {{ ss.caption }}
                </div>
              </div>
            </div>

            <!-- Add Screenshot Box -->
            <div class="bg-swiss-paper border border-swiss-ink/15 p-4 space-y-3">
              <p class="font-mono text-[11px] uppercase tracking-[0.08em] text-swiss-muted">
                Tambah Screenshot Baru
              </p>

              <div>
                <label class="block text-xs font-semibold text-swiss-body mb-1.5">Caption</label>
                <input
                  v-model="screenshotCaptionInput"
                  type="text"
                  class="swiss-input"
                  placeholder="Contoh: Halaman Dashboard, Tampilan Mobile"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-swiss-body mb-1.5">Opsi 1: Link URL</label>
                  <div class="flex gap-2">
                    <input
                      v-model="screenshotUrlInput"
                      type="url"
                      class="swiss-input flex-1 min-w-0 font-mono text-xs"
                      placeholder="https://..."
                    />
                    <button
                      type="button"
                      @click="addScreenshot"
                      aria-label="Tambah screenshot dari URL"
                      class="min-w-[44px] min-h-[44px] rounded-[2px] bg-swiss-ink hover:bg-swiss-crimson text-white flex items-center justify-center transition-colors shrink-0"
                    >
                      <Plus class="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-swiss-body mb-1.5">Opsi 2: Upload File</label>
                  <label
                    class="min-h-[44px] px-4 py-2 flex items-center justify-center gap-2 w-full bg-swiss-ground hover:bg-swiss-ink hover:text-white text-swiss-ink border border-swiss-ink/30 rounded-[2px] text-sm font-semibold cursor-pointer transition-colors"
                    :class="{ 'opacity-50 pointer-events-none': isUploadingScreenshot }"
                  >
                    <Loader2 v-if="isUploadingScreenshot" class="w-4 h-4 animate-spin" />
                    <Upload v-else class="w-4 h-4" />
                    <span>{{ isUploadingScreenshot ? 'Mengunggah...' : 'Pilih File' }}</span>
                    <input
                      type="file"
                      accept="image/*"
                      class="hidden"
                      @change="uploadScreenshot"
                      :disabled="isUploadingScreenshot"
                    />
                  </label>
                </div>
              </div>

              <p v-if="screenshotError" class="text-xs font-medium text-swiss-crimson">{{ screenshotError }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 03. Tech Stack & Metadata -->
      <section class="border border-swiss-ink/20 border-t-2 border-t-swiss-ink bg-swiss-ground p-5 sm:p-7">
        <h2 class="flex items-center gap-3 pb-4 mb-6 border-b border-swiss-ink/15 font-display text-lg font-bold tracking-[-0.02em] text-swiss-ink">
          <span class="font-mono text-xs font-bold text-swiss-crimson tabular-nums">03</span>
          <span>Tech Stack &amp; Tautan</span>
        </h2>

        <div class="space-y-6">
          <!-- Tech Stack -->
          <div>
            <label class="block text-sm font-semibold text-swiss-ink mb-2">Tech Stack</label>
            <div class="flex gap-2 mb-3">
              <input
                v-model="techInput"
                type="text"
                @keydown.enter.prevent="addTech"
                class="swiss-input flex-1 min-w-0"
                placeholder="Vue 3, Laravel, Flutter, Tailwind CSS..."
              />
              <button
                type="button"
                @click="addTech"
                aria-label="Tambah tech stack"
                class="min-w-[44px] min-h-[44px] px-4 rounded-[2px] bg-swiss-ink hover:bg-swiss-crimson text-white inline-flex items-center gap-1.5 text-sm font-semibold transition-colors shrink-0"
              >
                <Plus class="w-4 h-4" />
                <span class="hidden sm:inline">Tambah</span>
              </button>
            </div>

            <div v-if="formData.tech.length > 0" class="flex flex-wrap gap-2">
              <span
                v-for="tech in formData.tech"
                :key="tech"
                class="inline-flex items-center gap-2 px-2.5 py-1.5 bg-swiss-paper border border-swiss-ink/25 rounded-[2px] font-mono text-xs font-medium text-swiss-ink"
              >
                <span>{{ tech }}</span>
                <button
                  type="button"
                  @click="removeTech(tech)"
                  :aria-label="`Hapus ${tech}`"
                  class="text-swiss-muted hover:text-swiss-crimson transition-colors"
                >
                  <X class="w-3.5 h-3.5" />
                </button>
              </span>
            </div>
          </div>

          <!-- Accent Plate & Icon -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-semibold text-swiss-ink mb-2">Warna Fallback Kartu</label>
              <div class="grid grid-cols-6 gap-2">
                <button
                  v-for="grad in gradients"
                  :key="grad.value"
                  type="button"
                  @click="formData.bg_gradient = grad.value"
                  :title="grad.label"
                  :aria-label="grad.label"
                  class="h-11 rounded-[2px] border flex items-center justify-center transition-transform"
                  :class="formData.bg_gradient === grad.value ? 'border-swiss-ink ring-2 ring-swiss-ink ring-offset-2' : 'border-swiss-ink/20 hover:scale-105'"
                  :style="{ backgroundColor: grad.swatch }"
                >
                  <Check v-if="formData.bg_gradient === grad.value" class="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            <div>
              <label class="block text-sm font-semibold text-swiss-ink mb-2">Ikon Disiplin</label>
              <div class="grid grid-cols-6 gap-2">
                <button
                  v-for="ic in icons"
                  :key="ic.value"
                  type="button"
                  @click="formData.icon = ic.value"
                  :title="ic.label"
                  :aria-label="ic.label"
                  class="h-11 rounded-[2px] border flex items-center justify-center transition-colors"
                  :class="
                    formData.icon === ic.value
                      ? 'bg-swiss-ink text-white border-swiss-ink'
                      : 'bg-swiss-ground text-swiss-body border-swiss-ink/25 hover:border-swiss-ink hover:text-swiss-ink'
                  "
                >
                  <component :is="ic.icon" class="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <!-- Stars & Collaboration -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <div>
              <label for="project-stars" class="block text-sm font-semibold text-swiss-ink mb-2">GitHub Stars</label>
              <input
                id="project-stars"
                v-model.number="formData.stars"
                type="number"
                min="0"
                class="swiss-input font-mono tabular-nums"
              />
            </div>
            <label class="min-h-[44px] px-4 py-2.5 border border-swiss-ink/25 rounded-[2px] bg-swiss-paper/60 flex items-center gap-3 cursor-pointer hover:border-swiss-ink transition-colors">
              <input
                v-model="formData.collab_open"
                type="checkbox"
                class="w-4 h-4 accent-[#d6192a] rounded-[2px]"
              />
              <span class="text-sm font-semibold text-swiss-ink">Buka untuk Kolaborasi (Open Collab)</span>
            </label>
          </div>

          <!-- URLs -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label for="project-github" class="block text-sm font-semibold text-swiss-ink mb-2">GitHub URL</label>
              <input
                id="project-github"
                v-model="formData.github_url"
                type="url"
                class="swiss-input font-mono text-xs"
                placeholder="https://github.com/smartonesda/..."
              />
            </div>
            <div>
              <label for="project-demo" class="block text-sm font-semibold text-swiss-ink mb-2">Demo URL</label>
              <input
                id="project-demo"
                v-model="formData.demo_url"
                type="url"
                class="swiss-input font-mono text-xs"
                placeholder="https://demo.example.com"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- 04. Story & Team -->
      <section class="border border-swiss-ink/20 border-t-2 border-t-swiss-ink bg-swiss-ground p-5 sm:p-7">
        <h2 class="flex items-center gap-3 pb-4 mb-6 border-b border-swiss-ink/15 font-display text-lg font-bold tracking-[-0.02em] text-swiss-ink">
          <span class="font-mono text-xs font-bold text-swiss-crimson tabular-nums">04</span>
          <span>Cerita Proyek &amp; Tim Pengembang</span>
        </h2>

        <div class="space-y-6">
          <!-- Story Columns -->
          <div>
            <p class="text-sm font-semibold text-swiss-ink mb-3">
              Alur Pengembangan (Masalah → Solusi → Dampak)
            </p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.08em] text-swiss-crimson font-semibold mb-1.5">
                  <span>01</span>
                  <span>Masalah</span>
                </label>
                <textarea
                  v-model="formData.story.problem"
                  rows="4"
                  class="swiss-textarea text-sm"
                  placeholder="Apa masalah yang ingin diselesaikan?"
                ></textarea>
              </div>
              <div>
                <label class="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.08em] text-swiss-ink font-semibold mb-1.5">
                  <span>02</span>
                  <span>Solusi</span>
                </label>
                <textarea
                  v-model="formData.story.solution"
                  rows="4"
                  class="swiss-textarea text-sm"
                  placeholder="Bagaimana proyek ini menyelesaikannya?"
                ></textarea>
              </div>
              <div>
                <label class="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.08em] text-swiss-teal font-semibold mb-1.5">
                  <span>03</span>
                  <span>Dampak</span>
                </label>
                <textarea
                  v-model="formData.story.impact"
                  rows="4"
                  class="swiss-textarea text-sm"
                  placeholder="Apa hasil atau manfaat nyatanya?"
                ></textarea>
              </div>
            </div>
          </div>

          <!-- Team Members -->
          <div class="pt-5 border-t border-swiss-ink/15">
            <div class="flex items-center justify-between mb-3">
              <label class="text-sm font-semibold text-swiss-ink">Tim Pengembang</label>
              <span class="font-mono text-xs text-swiss-muted tabular-nums">
                {{ formData.team?.length || 0 }} anggota
              </span>
            </div>

            <div
              v-if="formData.team?.length > 0"
              class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-4"
            >
              <div
                v-for="(member, idx) in formData.team"
                :key="idx"
                class="bg-swiss-paper border border-swiss-ink/15 p-3 flex items-center justify-between gap-3"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-9 h-9 bg-swiss-ink text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    {{ member.name.charAt(0).toUpperCase() }}
                  </div>
                  <div class="min-w-0">
                    <p class="text-sm font-semibold text-swiss-ink truncate">{{ member.name }}</p>
                    <p class="font-mono text-[11px] text-swiss-muted truncate">{{ member.role }}</p>
                  </div>
                </div>
                <button
                  type="button"
                  @click="removeTeamMember(idx)"
                  :aria-label="`Hapus ${member.name}`"
                  class="w-8 h-8 rounded-[2px] border border-swiss-ink/15 bg-swiss-ground hover:bg-swiss-crimson hover:text-white hover:border-swiss-crimson text-swiss-muted flex items-center justify-center transition-colors shrink-0"
                >
                  <X class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div class="bg-swiss-paper border border-swiss-ink/15 p-4 space-y-3">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  v-model="teamNameInput"
                  type="text"
                  class="swiss-input"
                  placeholder="Nama anggota tim..."
                />
                <input
                  v-model="teamRoleInput"
                  type="text"
                  class="swiss-input"
                  placeholder="Role (mis: Frontend, Backend)"
                />
              </div>
              <button
                type="button"
                @click="addTeamMember"
                class="swiss-btn-outline w-full"
              >
                <Plus class="w-4 h-4" />
                <span>Tambah Anggota</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- 05. Development Timeline -->
      <section class="border border-swiss-ink/20 border-t-2 border-t-swiss-ink bg-swiss-ground p-5 sm:p-7">
        <h2 class="flex items-center gap-3 pb-4 mb-6 border-b border-swiss-ink/15 font-display text-lg font-bold tracking-[-0.02em] text-swiss-ink">
          <span class="font-mono text-xs font-bold text-swiss-crimson tabular-nums">05</span>
          <span>Perjalanan Pengembangan</span>
        </h2>

        <div class="space-y-4">
          <div
            v-if="formData.timeline?.length > 0"
            class="border border-swiss-ink/15 divide-y divide-swiss-ink/15"
          >
            <div
              v-for="(event, idx) in formData.timeline"
              :key="idx"
              class="p-4 bg-swiss-ground flex items-start justify-between gap-4"
            >
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="font-mono text-xs font-bold text-swiss-crimson tabular-nums pt-0.5 shrink-0">
                  {{ String(idx + 1).padStart(2, '0') }}
                </span>
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                    <span class="font-mono text-xs font-semibold text-swiss-muted">{{ event.date }}</span>
                    <span class="text-sm font-bold text-swiss-ink">{{ event.event }}</span>
                  </div>
                  <p v-if="event.description" class="mt-1 text-xs text-swiss-body leading-relaxed">
                    {{ event.description }}
                  </p>
                </div>
              </div>
              <button
                type="button"
                @click="removeTimelineEvent(idx)"
                :aria-label="`Hapus event ${event.event}`"
                class="w-8 h-8 rounded-[2px] border border-swiss-ink/15 bg-swiss-paper hover:bg-swiss-crimson hover:text-white hover:border-swiss-crimson text-swiss-muted flex items-center justify-center transition-colors shrink-0"
              >
                <X class="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div class="bg-swiss-paper border border-swiss-ink/15 p-4 space-y-3">
            <div class="flex flex-col sm:flex-row gap-3">
              <input
                v-model="timelineDateInput"
                type="text"
                class="swiss-input w-full sm:w-36 font-mono text-xs"
                placeholder="Okt 2025"
              />
              <input
                v-model="timelineEventInput"
                type="text"
                class="swiss-input flex-1 min-w-0"
                placeholder="Nama milestone (mis: Rilis Versi 1.0)"
              />
            </div>
            <input
              v-model="timelineDescInput"
              type="text"
              class="swiss-input"
              placeholder="Catatan singkat (opsional)"
            />
            <button
              type="button"
              @click="addTimelineEvent"
              class="swiss-btn-outline w-full"
            >
              <Plus class="w-4 h-4" />
              <span>Tambah Milestone</span>
            </button>
          </div>
        </div>
      </section>

      <!-- 06. Demo Login Credentials -->
      <section class="border border-swiss-ink/20 border-t-2 border-t-swiss-ink bg-swiss-ground p-5 sm:p-7">
        <div class="pb-4 mb-6 border-b border-swiss-ink/15">
          <h2 class="flex items-center gap-3 font-display text-lg font-bold tracking-[-0.02em] text-swiss-ink">
            <span class="font-mono text-xs font-bold text-swiss-crimson tabular-nums">06</span>
            <span>Kredensial Demo Login</span>
          </h2>
          <p class="mt-1 text-xs text-swiss-muted">
            Opsional — isi jika demo aplikasi membutuhkan akun uji coba. Akan ditampilkan di halaman detail proyek.
          </p>
        </div>

        <div class="space-y-4">
          <div v-if="formData.login_credentials?.length > 0" class="space-y-3">
            <div
              v-for="(cred, idx) in formData.login_credentials"
              :key="idx"
              class="border border-swiss-ink/20 border-l-[3px] border-l-swiss-ink bg-swiss-paper/60 p-4 space-y-2.5"
            >
              <div class="flex items-center justify-between gap-3">
                <span class="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-swiss-ink">
                  <KeyRound class="w-3.5 h-3.5 text-swiss-crimson" />
                  {{ cred.label }}
                </span>
                <button
                  type="button"
                  @click="removeCredential(idx)"
                  :aria-label="`Hapus kredensial ${cred.label}`"
                  class="w-8 h-8 rounded-[2px] border border-swiss-ink/15 bg-swiss-ground hover:bg-swiss-crimson hover:text-white hover:border-swiss-crimson text-swiss-muted flex items-center justify-center transition-colors"
                >
                  <X class="w-3.5 h-3.5" />
                </button>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div class="flex items-center gap-2 bg-swiss-ground border border-swiss-ink/15 px-3 py-2">
                  <span class="font-mono uppercase text-[11px] text-swiss-muted shrink-0">User</span>
                  <code class="font-mono text-swiss-ink truncate">{{ cred.username }}</code>
                </div>
                <div class="flex items-center gap-2 bg-swiss-ground border border-swiss-ink/15 px-3 py-2">
                  <span class="font-mono uppercase text-[11px] text-swiss-muted shrink-0">Pass</span>
                  <code class="font-mono text-swiss-ink truncate">{{ cred.password }}</code>
                </div>
              </div>

              <p v-if="cred.note" class="text-xs text-swiss-body">
                Catatan: {{ cred.note }}
              </p>
            </div>
          </div>

          <div
            v-else
            class="border border-dashed border-swiss-ink/25 bg-swiss-paper/40 py-7 px-4 text-center text-swiss-muted"
          >
            <KeyRound class="w-6 h-6 mx-auto mb-2 opacity-50" />
            <p class="text-xs font-medium">Belum ada akun demo yang ditambahkan.</p>
          </div>

          <!-- Add Credential Form -->
          <div class="bg-swiss-paper border border-swiss-ink/15 p-4 space-y-3">
            <p class="font-mono text-[11px] uppercase tracking-[0.08em] text-swiss-muted">
              Tambah Kredensial Baru
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-swiss-body mb-1.5">Label / Role</label>
                <input
                  v-model="credLabelInput"
                  type="text"
                  class="swiss-input"
                  placeholder="Admin, Guru, Siswa..."
                />
              </div>
              <div>
                <label class="block text-xs font-semibold text-swiss-body mb-1.5">Catatan (opsional)</label>
                <input
                  v-model="credNoteInput"
                  type="text"
                  class="swiss-input"
                  placeholder="Akses penuh, mode demo..."
                />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-swiss-body mb-1.5">Username / Email *</label>
                <input
                  v-model="credUsernameInput"
                  type="text"
                  class="swiss-input font-mono text-xs"
                  placeholder="admin@demo.com"
                />
              </div>
              <div>
                <label class="block text-xs font-semibold text-swiss-body mb-1.5">Password *</label>
                <div class="relative">
                  <input
                    v-model="credPasswordInput"
                    :type="showCredPassword ? 'text' : 'password'"
                    class="swiss-input pr-11 font-mono text-xs"
                    placeholder="password123"
                  />
                  <button
                    type="button"
                    @click="showCredPassword = !showCredPassword"
                    :aria-label="showCredPassword ? 'Sembunyikan password' : 'Tampilkan password'"
                    class="absolute inset-y-0 right-0 px-3 flex items-center text-swiss-muted hover:text-swiss-ink transition-colors"
                  >
                    <Eye v-if="!showCredPassword" class="w-4 h-4" />
                    <EyeOff v-else class="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              @click="addCredential"
              :disabled="!credUsernameInput.trim() || !credPasswordInput.trim()"
              class="swiss-btn-outline w-full disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Plus class="w-4 h-4" />
              <span>Tambah Kredensial</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Bottom Submit Strip -->
      <div class="pt-5 border-t-2 border-swiss-ink flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3">
        <button type="button" @click="goBack" class="swiss-btn-outline">
          Batal
        </button>
        <button
          type="submit"
          :disabled="isSubmitting"
          class="swiss-btn-primary disabled:opacity-50"
        >
          <Loader2 v-if="isSubmitting" class="w-4 h-4 animate-spin" />
          <Save v-else class="w-4 h-4" />
          <span>{{ isSubmitting ? 'Menyimpan...' : 'Simpan Project' }}</span>
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
@layer components {
  .swiss-input {
    width: 100%;
    min-height: 44px;
    padding: 0.625rem 0.875rem;
    background-color: var(--color-swiss-ground);
    border: 1px solid color-mix(in srgb, var(--color-swiss-ink) 28%, transparent);
    border-radius: 2px;
    font-size: 0.875rem;
    color: var(--color-swiss-ink);
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }
  
  .swiss-input::placeholder,
  .swiss-textarea::placeholder {
    color: var(--color-swiss-muted);
  }
  
  .swiss-input:focus,
  .swiss-textarea:focus {
    outline: none;
    border-color: var(--color-swiss-ink);
    box-shadow: 0 0 0 1px var(--color-swiss-ink);
  }
  
  .swiss-textarea {
    width: 100%;
    padding: 0.625rem 0.875rem;
    background-color: var(--color-swiss-ground);
    border: 1px solid color-mix(in srgb, var(--color-swiss-ink) 28%, transparent);
    border-radius: 2px;
    font-size: 0.875rem;
    color: var(--color-swiss-ink);
    resize: vertical;
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }
}

input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
input:-webkit-autofill:active {
  -webkit-box-shadow: 0 0 0 30px #ffffff inset !important;
  -webkit-text-fill-color: #0e1116 !important;
  caret-color: #0e1116;
}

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
