<script setup>
import { ref, onMounted } from 'vue'
import { useCategoryStore } from '@/stores/categories'
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  Tag,
  AlertTriangle,
  Check,
  Folder,
  Globe,
  Smartphone,
  Gamepad2,
  Cpu,
  Layout,
  BookOpen
} from 'lucide-vue-next'

const categoryStore = useCategoryStore()

// Modal state
const showModal = ref(false)
const isEditing = ref(false)
const editingId = ref(null)
const formData = ref({ name: '', color: '#d6192a', icon: 'folder' })

// Toast
const toast = ref({ show: false, message: '', type: 'success' })
const showToast = (message, type = 'success') => {
  toast.value = { show: true, message, type }
  setTimeout(() => { toast.value.show = false }, 4000)
}

// Delete confirmation
const showDeleteModal = ref(false)
const deleteTarget = ref(null)

const colors = [
  '#d6192a', '#0e1116', '#0f766e', '#2563eb', '#d97706', '#7c3aed', '#525d6d'
]

const icons = [
  { value: 'folder', label: 'Folder', component: Folder },
  { value: 'globe', label: 'Web', component: Globe },
  { value: 'smartphone', label: 'Mobile', component: Smartphone },
  { value: 'gamepad-2', label: 'Game', component: Gamepad2 },
  { value: 'cpu', label: 'IoT', component: Cpu },
  { value: 'layout', label: 'Layout', component: Layout },
  { value: 'book-open', label: 'Book', component: BookOpen }
]

const getIconComponent = (iconName) => {
  return icons.find((i) => i.value === iconName)?.component || Folder
}

onMounted(() => {
  categoryStore.fetchCategories()
})

const openCreateModal = () => {
  isEditing.value = false
  editingId.value = null
  formData.value = { name: '', color: '#d6192a', icon: 'folder' }
  showModal.value = true
}

const openEditModal = (category) => {
  isEditing.value = true
  editingId.value = category.id
  formData.value = {
    name: category.name,
    color: category.color || '#d6192a',
    icon: category.icon || 'folder'
  }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  formData.value = { name: '', color: '#d6192a', icon: 'folder' }
}

const handleSubmit = async () => {
  if (!formData.value.name?.trim()) {
    showToast('Nama kategori wajib diisi.', 'error')
    return
  }

  let result
  if (isEditing.value) {
    result = await categoryStore.updateCategory(editingId.value, formData.value)
    if (result.success) {
      showToast('Kategori berhasil diperbarui.', 'success')
    }
  } else {
    result = await categoryStore.createCategory(formData.value)
    if (result.success) {
      showToast('Kategori berhasil ditambahkan.', 'success')
    }
  }

  if (result.success) {
    closeModal()
  } else {
    showToast(result.message, 'error')
  }
}

const confirmDelete = (category) => {
  deleteTarget.value = category
  showDeleteModal.value = true
}

const handleDelete = async () => {
  if (!deleteTarget.value) return

  const result = await categoryStore.deleteCategory(deleteTarget.value.id)
  if (result.success) {
    showToast('Kategori berhasil dihapus.', 'success')
  } else {
    showToast(result.message, 'error')
  }
  showDeleteModal.value = false
  deleteTarget.value = null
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
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-swiss-ink/15">
      <div>
        <h1 class="font-display text-[1.75rem] sm:text-[2rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-swiss-ink">
          Kelola Kategori
        </h1>
        <p class="mt-1.5 text-sm text-swiss-body">
          Atur kategori proyek yang tampil pada filter galeri karya dan formulir unggah.
        </p>
      </div>
      <button type="button" @click="openCreateModal" class="swiss-btn-primary shrink-0 self-start sm:self-auto">
        <Plus class="w-4 h-4" />
        <span>Tambah Kategori</span>
      </button>
    </div>

    <!-- Loading Skeleton Grid -->
    <div
      v-if="categoryStore.isLoading && categoryStore.categories.length === 0"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-swiss-ink/15 border border-swiss-ink/15 border-t-2 border-t-swiss-ink"
    >
      <div v-for="n in 6" :key="n" class="bg-swiss-ground p-5 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3.5 flex-1">
          <div class="w-10 h-10 bg-swiss-paper-hover animate-pulse"></div>
          <div class="space-y-2 flex-1">
            <div class="h-4 w-28 bg-swiss-paper-hover animate-pulse"></div>
            <div class="h-3 w-20 bg-swiss-paper-hover animate-pulse"></div>
          </div>
        </div>
        <div class="h-8 w-16 bg-swiss-paper-hover animate-pulse"></div>
      </div>
    </div>

    <!-- Empty State -->
    <div
      v-else-if="categoryStore.categories.length === 0"
      class="border border-swiss-ink/20 border-t-2 border-t-swiss-ink bg-swiss-paper/60 px-6 py-16 text-center"
    >
      <div class="w-12 h-12 mx-auto mb-4 border border-swiss-ink/20 bg-swiss-ground flex items-center justify-center text-swiss-muted">
        <Tag class="w-6 h-6" />
      </div>
      <h2 class="font-display text-lg font-bold text-swiss-ink">Belum ada kategori</h2>
      <p class="mt-1.5 text-sm text-swiss-body mb-6">
        Tambahkan kategori pertama seperti Web App, Mobile App, atau IoT & Systems.
      </p>
      <button type="button" @click="openCreateModal" class="swiss-btn-primary">
        <Plus class="w-4 h-4" />
        <span>Tambah Kategori Pertama</span>
      </button>
    </div>

    <!-- Categories Ledger Grid -->
    <div v-else class="space-y-3">
      <p class="font-mono text-xs uppercase tracking-[0.08em] text-swiss-muted tabular-nums">
        Total {{ categoryStore.categories.length }} kategori aktif
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-swiss-ink/15 border border-swiss-ink/20 border-t-2 border-t-swiss-ink">
        <div
          v-for="category in categoryStore.categories"
          :key="category.id"
          class="bg-swiss-ground hover:bg-swiss-paper/70 p-5 flex items-center justify-between gap-4 transition-colors"
        >
          <div class="flex items-center gap-3.5 min-w-0">
            <div
              class="w-10 h-10 border border-swiss-ink/15 bg-swiss-paper flex items-center justify-center shrink-0 relative"
            >
              <span
                class="absolute inset-y-0 left-0 w-[3px]"
                :style="{ backgroundColor: category.color || '#d6192a' }"
                aria-hidden="true"
              ></span>
              <component
                :is="getIconComponent(category.icon)"
                class="w-4 h-4 text-swiss-ink"
              />
            </div>
            <div class="min-w-0">
              <h3 class="text-sm font-bold text-swiss-ink truncate">{{ category.name }}</h3>
              <p class="font-mono text-xs text-swiss-muted truncate">{{ category.slug }}</p>
            </div>
          </div>

          <div class="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              @click="openEditModal(category)"
              :aria-label="`Edit kategori ${category.name}`"
              class="w-9 h-9 rounded-[2px] border border-swiss-ink/20 bg-swiss-ground hover:bg-swiss-ink hover:text-white hover:border-swiss-ink text-swiss-body flex items-center justify-center transition-colors"
            >
              <Pencil class="w-4 h-4" />
            </button>
            <button
              type="button"
              @click="confirmDelete(category)"
              :aria-label="`Hapus kategori ${category.name}`"
              class="w-9 h-9 rounded-[2px] border border-swiss-ink/20 bg-swiss-ground hover:bg-swiss-crimson hover:text-white hover:border-swiss-crimson text-swiss-crimson flex items-center justify-center transition-colors"
            >
              <Trash2 class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Create / Edit Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="showModal"
          class="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-modal-title"
        >
          <div class="absolute inset-0 bg-swiss-ink/65" @click="closeModal"></div>
          <div class="relative bg-swiss-ground border-2 border-swiss-ink border-t-[4px] border-t-swiss-ink w-full max-w-md p-6 sm:p-7">
            <div class="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-swiss-ink/15">
              <h2 id="category-modal-title" class="font-display text-lg font-bold text-swiss-ink">
                {{ isEditing ? 'Edit Kategori' : 'Tambah Kategori' }}
              </h2>
              <button
                type="button"
                @click="closeModal"
                aria-label="Tutup modal"
                class="w-8 h-8 rounded-[2px] border border-swiss-ink/20 flex items-center justify-center text-swiss-muted hover:text-swiss-ink hover:border-swiss-ink transition-colors"
              >
                <X class="w-4 h-4" />
              </button>
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-5">
              <!-- Name -->
              <div>
                <label for="cat-name" class="block text-sm font-semibold text-swiss-ink mb-2">
                  Nama Kategori <span class="text-swiss-crimson">*</span>
                </label>
                <input
                  id="cat-name"
                  v-model="formData.name"
                  type="text"
                  placeholder="Contoh: Web App, Mobile App, IoT"
                  class="w-full min-h-[44px] px-3.5 py-2.5 bg-swiss-ground border border-swiss-ink/30 rounded-[2px] text-sm text-swiss-ink placeholder:text-swiss-muted focus:outline-none focus:border-swiss-ink focus:ring-1 focus:ring-swiss-ink transition-colors"
                />
              </div>

              <!-- Color Swatch -->
              <div>
                <label class="block text-sm font-semibold text-swiss-ink mb-2">Warna Penanda</label>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="color in colors"
                    :key="color"
                    type="button"
                    @click="formData.color = color"
                    :aria-label="`Pilih warna ${color}`"
                    class="w-9 h-9 rounded-[2px] border transition-transform flex items-center justify-center"
                    :class="formData.color === color ? 'border-swiss-ink ring-2 ring-swiss-ink ring-offset-2' : 'border-swiss-ink/20 hover:scale-105'"
                    :style="{ backgroundColor: color }"
                  >
                    <Check v-if="formData.color === color" class="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              <!-- Icon Selector -->
              <div>
                <label class="block text-sm font-semibold text-swiss-ink mb-2">Ikon</label>
                <div class="grid grid-cols-4 sm:grid-cols-7 gap-2">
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
                        : 'bg-swiss-ground text-swiss-body border-swiss-ink/20 hover:border-swiss-ink hover:text-swiss-ink'
                    "
                  >
                    <component :is="ic.component" class="w-4 h-4" />
                  </button>
                </div>
              </div>

              <!-- Actions -->
              <div class="pt-4 border-t border-swiss-ink/15 flex items-center justify-end gap-3">
                <button type="button" @click="closeModal" class="swiss-btn-outline">
                  Batal
                </button>
                <button
                  type="submit"
                  :disabled="categoryStore.isLoading"
                  class="swiss-btn-primary disabled:opacity-50"
                >
                  <Loader2 v-if="categoryStore.isLoading" class="w-4 h-4 animate-spin" />
                  <span>{{ isEditing ? 'Simpan Perubahan' : 'Simpan Kategori' }}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Delete Confirmation Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="showDeleteModal"
          class="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-cat-title"
        >
          <div class="absolute inset-0 bg-swiss-ink/65" @click="showDeleteModal = false; deleteTarget = null"></div>
          <div class="relative bg-swiss-ground border-2 border-swiss-ink border-t-[4px] border-t-swiss-crimson w-full max-w-md p-6 sm:p-7">
            <div class="flex items-start gap-3.5">
              <div class="w-10 h-10 bg-swiss-crimson-tint border border-swiss-crimson/30 flex items-center justify-center shrink-0">
                <AlertTriangle class="w-5 h-5 text-swiss-crimson" />
              </div>
              <div class="min-w-0">
                <h3 id="delete-cat-title" class="font-display text-lg font-bold text-swiss-ink">
                  Hapus Kategori?
                </h3>
                <p class="mt-1.5 text-sm text-swiss-body leading-relaxed">
                  Anda yakin ingin menghapus kategori <strong class="text-swiss-ink">"{{ deleteTarget?.name }}"</strong>?
                </p>
              </div>
            </div>

            <div class="mt-6 pt-5 border-t border-swiss-ink/15 flex items-center justify-end gap-3">
              <button
                type="button"
                @click="showDeleteModal = false; deleteTarget = null"
                class="swiss-btn-outline"
              >
                Batal
              </button>
              <button
                type="button"
                @click="handleDelete"
                :disabled="categoryStore.isLoading"
                class="swiss-btn-primary disabled:opacity-50"
              >
                <Loader2 v-if="categoryStore.isLoading" class="w-4 h-4 animate-spin" />
                <Trash2 v-else class="w-4 h-4" />
                <span>Hapus Kategori</span>
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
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
