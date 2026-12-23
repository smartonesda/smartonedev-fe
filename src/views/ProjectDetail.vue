<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import axios from 'axios'
import { useSeoMeta } from '@/composables/useSeoMeta'
import { optimizeImageUrl } from '@/utils/image.js'
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Calendar,
  ChevronLeft,
  ChevronRight,
  UserCircle,
  Star,
  Maximize2,
  Minimize2,
  X,
  KeyRound,
  Eye,
  EyeOff,
  Copy,
  Check,
  ZoomIn,
  ZoomOut,
  Layout
} from 'lucide-vue-next'
import NavbarComponent from '@/components/NavbarComponent.vue'
import FooterComponent from '@/components/FooterComponent.vue'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

const route = useRoute()
const router = useRouter()

const project = ref(null)
const isLoading = ref(true)
const currentScreenshot = ref(0)
const isLightboxOpen = ref(false)
const zoomLevel = ref(1)

watch(
  project,
  (p) => {
    if (!p) return
    const slug = p.slug || p.id
    const desc =
      p.description ||
      `Detail karya perangkat lunak ${p.title} oleh siswa RPL SMKS Antartika 1 Sidoarjo di SmartOneDev.`
    useSeoMeta({
      title: p.title,
      description: desc,
      image: p.image ? optimizeImageUrl(p.image, { width: 1200 }) : undefined,
      type: 'article',
      path: `/project/${slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'SoftwareApplication',
            name: p.title,
            description: desc,
            applicationCategory: p.category || 'WebApplication',
            author: {
              '@type': 'Person',
              name: p.author || 'Tim RPL SMKS Antartika 1 Sidoarjo',
            },
            image: p.image || undefined,
            url: `https://smartonedev.smkantartika1sda.sch.id/project/${slug}`,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Beranda',
                item: 'https://smartonedev.smkantartika1sda.sch.id/',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Karya',
                item: 'https://smartonedev.smkantartika1sda.sch.id/karya',
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: p.title,
                item: `https://smartonedev.smkantartika1sda.sch.id/project/${slug}`,
              },
            ],
          },
        ],
      },
    })
  },
  { immediate: true },
)

const showPasswords = ref({})
const copiedField = ref(null)

const toggleShowPassword = (index) => {
  showPasswords.value[index] = !showPasswords.value[index]
}

const copyToClipboard = async (text, fieldKey) => {
  try {
    await navigator.clipboard.writeText(text)
    copiedField.value = fieldKey
    setTimeout(() => {
      copiedField.value = null
    }, 2000)
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = text
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
    copiedField.value = fieldKey
    setTimeout(() => {
      copiedField.value = null
    }, 2000)
  }
}

const formatDate = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const goBack = () => {
  if (window.history.state && window.history.state.back) {
    router.back()
  } else {
    router.push('/karya')
  }
}

const screenshotsList = computed(() => {
  if (!project.value) return []
  let list = []
  const raw = project.value.screenshots

  if (Array.isArray(raw) && raw.length > 0) {
    list = raw
  } else if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) list = parsed
    } catch {
      // ignore invalid JSON
    }
  }

  if (list.length === 0 && project.value.image) {
    list = [{ url: project.value.image, caption: `${project.value.title} — Tampilan Utama` }]
  }

  return list
    .map((item, idx) => {
      if (typeof item === 'string') {
        return { url: item, caption: `Screenshot ${idx + 1}` }
      }
      return {
        url: item.url || item.image || item.src,
        caption: item.caption || item.title || `Preview ${idx + 1}`,
      }
    })
    .filter((item) => Boolean(item.url))
})

const nextScreenshot = () => {
  if (screenshotsList.value.length > 0) {
    currentScreenshot.value = (currentScreenshot.value + 1) % screenshotsList.value.length
    resetZoom()
  }
}

const prevScreenshot = () => {
  if (screenshotsList.value.length > 0) {
    currentScreenshot.value =
      currentScreenshot.value === 0
        ? screenshotsList.value.length - 1
        : currentScreenshot.value - 1
    resetZoom()
  }
}

const openLightbox = (index) => {
  currentScreenshot.value = index
  zoomLevel.value = 1
  isLightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  isLightboxOpen.value = false
  zoomLevel.value = 1
  document.body.style.overflow = ''
}

const zoomIn = () => {
  if (zoomLevel.value < 3) {
    zoomLevel.value = Math.min(3, +(zoomLevel.value + 0.5).toFixed(1))
  }
}

const zoomOut = () => {
  if (zoomLevel.value > 1) {
    zoomLevel.value = Math.max(1, +(zoomLevel.value - 0.5).toFixed(1))
  }
}

const resetZoom = () => {
  zoomLevel.value = 1
}

const toggleZoom = () => {
  zoomLevel.value = zoomLevel.value === 1 ? 2 : 1
}

const handleKeyDown = (e) => {
  if (!isLightboxOpen.value) return
  if (e.key === 'Escape') closeLightbox()
  else if (e.key === 'ArrowRight') nextScreenshot()
  else if (e.key === 'ArrowLeft') prevScreenshot()
  else if (e.key === '+' || e.key === '=') zoomIn()
  else if (e.key === '-') zoomOut()
  else if (e.key === '0') resetZoom()
}

onMounted(async () => {
  window.addEventListener('keydown', handleKeyDown)
  const slug = route.params.slug

  const storedProject = sessionStorage.getItem('currentProject')
  if (storedProject) {
    try {
      const parsed = JSON.parse(storedProject)
      if (parsed.slug === slug || String(parsed.id) === slug) {
        project.value = parsed
        isLoading.value = false
        return
      }
    } catch {
      // ignore storage error
    }
  }

  try {
    const response = await axios.get(`${API_URL}/gallery`)
    const projects = response.data.data || response.data || []
    const found = projects.find((p) => p.slug === slug || String(p.id) === slug)
    if (found) {
      project.value = found
      sessionStorage.setItem('currentProject', JSON.stringify(found))
    }
  } catch (err) {
    console.error('Failed to fetch project by slug:', err.message)
  }

  isLoading.value = false
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="swiss-surface min-h-screen flex flex-col justify-between overflow-x-clip">
    <NavbarComponent />

    <main class="flex-grow pt-[70px] sm:pt-[78px]">
      <!-- Loading State -->
      <div v-if="isLoading" class="swiss-container py-28 flex flex-col items-center justify-center text-center">
        <div class="w-8 h-8 border-2 border-swiss-ink border-t-swiss-crimson rounded-full animate-spin mb-4"></div>
        <p class="font-mono text-xs uppercase tracking-[0.06em] text-swiss-muted">Memuat detail proyek...</p>
      </div>

      <!-- Not Found State -->
      <div v-else-if="!project" class="swiss-container py-28 flex flex-col items-center justify-center text-center">
        <div class="w-12 h-12 border border-swiss-ink/25 bg-swiss-paper flex items-center justify-center mb-5 text-swiss-crimson">
          <Layout class="w-5 h-5" />
        </div>
        <h1 class="font-display font-black text-3xl text-swiss-ink">Proyek Tidak Ditemukan</h1>
        <p class="mt-3 text-sm text-swiss-body max-w-md leading-relaxed">
          Proyek yang kamu cari belum tersedia atau tautannya telah berubah.
        </p>
        <button type="button" @click="goBack" class="mt-7 swiss-btn-primary">
          <ArrowLeft class="w-4 h-4" />
          <span>Kembali ke Galeri Karya</span>
        </button>
      </div>

      <!-- Project Specification View -->
      <div v-else>
        <!-- Breadcrumb & Back Strip -->
        <div class="bg-swiss-paper border-b border-swiss-hairline">
          <div class="swiss-container py-3.5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              @click="goBack"
              class="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold text-swiss-ink hover:text-swiss-crimson transition-colors cursor-pointer"
            >
              <ArrowLeft class="w-4 h-4" />
              <span>Kembali ke Galeri</span>
            </button>

            <nav aria-label="Breadcrumb" class="flex items-center gap-2 font-mono text-[11px] text-swiss-muted">
              <RouterLink to="/" class="hover:text-swiss-ink">Beranda</RouterLink>
              <span>/</span>
              <RouterLink to="/karya" class="hover:text-swiss-ink">Karya</RouterLink>
              <span>/</span>
              <span class="text-swiss-ink font-semibold truncate max-w-[180px] sm:max-w-xs">{{ project.title }}</span>
            </nav>
          </div>
        </div>

        <!-- Editorial Project Masthead -->
        <header class="bg-swiss-ground border-b-2 border-swiss-ink py-10 sm:py-14">
          <div class="swiss-container">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <!-- Left 8 Cols: Title, Status, Description -->
              <div class="lg:col-span-8">
                <h1 class="font-display font-black text-[clamp(2rem,4.5vw,3.75rem)] tracking-[-0.032em] leading-[1.03] text-swiss-ink text-balance">
                  {{ project.title }}
                </h1>

                <!-- Inline Metadata Row Below Title -->
                <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-swiss-muted">
                  <span class="font-bold uppercase text-swiss-ink">{{ project.category || 'Web App' }}</span>
                  <template v-if="project.collab_open">
                    <span>·</span>
                    <span class="inline-flex items-center gap-1.5 font-bold uppercase text-swiss-teal">
                      <span class="w-2 h-2 rounded-full bg-swiss-teal"></span>
                      OPEN COLLAB
                    </span>
                  </template>
                  <span>·</span>
                  <span class="inline-flex items-center gap-1.5 font-sans text-swiss-body font-medium">
                    <UserCircle class="w-3.5 h-3.5 text-swiss-muted" />
                    {{ project.author || 'Tim RPL Antartika' }}
                  </span>
                  <template v-if="project.created_at">
                    <span>·</span>
                    <span class="inline-flex items-center gap-1.5 tabular-nums">
                      <Calendar class="w-3.5 h-3.5 text-swiss-crimson" />
                      {{ formatDate(project.created_at) }}
                    </span>
                  </template>
                  <template v-if="project.stars">
                    <span>·</span>
                    <span class="inline-flex items-center gap-1 text-swiss-ink font-bold tabular-nums">
                      <Star class="w-3.5 h-3.5" />
                      {{ project.stars }}
                    </span>
                  </template>
                </div>

                <p class="mt-6 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-swiss-body max-w-[64ch]">
                  {{ project.description }}
                </p>
              </div>

              <!-- Right 4 Cols: Direct Actions & Stack Summary -->
              <div class="lg:col-span-4 lg:border-l lg:border-swiss-hairline lg:pl-8 flex flex-col gap-5">
                <div v-if="project.demo_url || project.github_url" class="flex flex-col gap-2.5">
                  <a
                    v-if="project.demo_url"
                    :href="project.demo_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="swiss-btn-primary w-full"
                  >
                    <span>Buka Live Demo</span>
                    <ArrowUpRight class="w-4 h-4" />
                  </a>

                  <a
                    v-if="project.github_url"
                    :href="project.github_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="swiss-btn-outline w-full"
                  >
                    <Github class="w-4 h-4" />
                    <span>Repositori GitHub</span>
                    <ArrowUpRight class="w-3.5 h-3.5" />
                  </a>
                </div>

                <div v-if="project.tech && project.tech.length" class="pt-4 border-t border-swiss-hairline">
                  <div class="font-display text-xs font-extrabold uppercase tracking-[0.06em] text-swiss-ink mb-2.5">
                    Tech Stack
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    <span
                      v-for="tech in project.tech"
                      :key="tech"
                      class="px-2.5 py-1 bg-swiss-paper border border-swiss-hairline font-mono text-[11.5px] font-medium text-swiss-ink"
                    >
                      {{ tech }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <!-- Section 1: Interactive Screenshot & Zoom Viewer -->
        <section v-if="screenshotsList.length > 0" class="bg-swiss-paper border-b border-swiss-ink/20 py-12 sm:py-16">
          <div class="swiss-container">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <h2 class="font-display font-extrabold text-[22px] sm:text-[26px] tracking-[-0.025em] text-swiss-ink">
                Tampilan &amp; Pratinjau Visual
              </h2>
              <span class="font-mono text-xs text-swiss-muted tabular-nums">
                {{ String(currentScreenshot + 1).padStart(2, '0') }} / {{ String(screenshotsList.length).padStart(2, '0') }} · Klik gambar untuk zoom
              </span>
            </div>

            <!-- Carbon Architectural Preview Stage -->
            <div class="bg-swiss-ink border border-swiss-ink p-3 sm:p-5">
              <div
                @click="openLightbox(currentScreenshot)"
                role="button"
                tabindex="0"
                @keydown.enter="openLightbox(currentScreenshot)"
                class="relative aspect-[16/9] max-h-[540px] w-full bg-swiss-dark-surface border border-white/15 overflow-hidden cursor-zoom-in group flex items-center justify-center"
              >
                <img
                  :src="optimizeImageUrl(screenshotsList[currentScreenshot].url, { width: 1280 })"
                  :alt="screenshotsList[currentScreenshot].caption"
                  width="1280"
                  height="720"
                  decoding="async"
                  class="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />

                <!-- Inline Prev / Next Controls -->
                <button
                  v-if="screenshotsList.length > 1"
                  type="button"
                  @click.stop="prevScreenshot"
                  aria-label="Gambar sebelumnya"
                  class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-swiss-ink/90 hover:bg-swiss-crimson border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft class="w-5 h-5" />
                </button>
                <button
                  v-if="screenshotsList.length > 1"
                  type="button"
                  @click.stop="nextScreenshot"
                  aria-label="Gambar berikutnya"
                  class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-swiss-ink/90 hover:bg-swiss-crimson border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight class="w-5 h-5" />
                </button>
              </div>

              <!-- Caption & Fullscreen Trigger Bar -->
              <div class="mt-3.5 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <p class="text-xs sm:text-sm text-swiss-dark-ink font-medium">
                  {{ screenshotsList[currentScreenshot].caption }}
                </p>
                <button
                  type="button"
                  @click="openLightbox(currentScreenshot)"
                  class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-white hover:text-swiss-dark-crimson transition-colors cursor-pointer"
                >
                  <Maximize2 class="w-3.5 h-3.5" />
                  <span>Zoom Fullscreen</span>
                </button>
              </div>

              <!-- Thumbnail Strip -->
              <div
                v-if="screenshotsList.length > 1"
                class="flex items-center gap-2.5 mt-4 overflow-x-auto pb-1 no-scrollbar"
              >
                <button
                  v-for="(item, idx) in screenshotsList"
                  :key="idx"
                  type="button"
                  @click="currentScreenshot = idx"
                  class="w-24 sm:w-28 aspect-video overflow-hidden shrink-0 border-2 transition-colors cursor-pointer bg-swiss-dark-surface"
                  :class="
                    currentScreenshot === idx
                      ? 'border-swiss-crimson opacity-100'
                      : 'border-white/15 opacity-55 hover:opacity-100'
                  "
                  :aria-label="`Pilih pratinjau ${idx + 1}`"
                >
                  <img
                    :src="optimizeImageUrl(item.url, { width: 240 })"
                    :alt="item.caption"
                    width="112"
                    height="63"
                    loading="lazy"
                    decoding="async"
                    class="w-full h-full object-cover"
                  />
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 2: Story & Impact Architectural Ledger -->
        <section v-if="project.story" class="bg-swiss-ground border-b border-swiss-hairline py-14 sm:py-20">
          <div class="swiss-container">
            <h2 class="font-display font-extrabold text-[clamp(1.65rem,3vw,2.35rem)] tracking-[-0.025em] text-swiss-ink mb-8">
              Cerita &amp; Dampak Proyek
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-3 border-t-2 border-b border-swiss-ink divide-y md:divide-y-0 md:divide-x divide-swiss-hairline">
              <div class="py-6 md:py-8 md:pr-8">
                <h3 class="font-display font-bold text-lg text-swiss-ink flex items-baseline gap-2.5">
                  <span class="font-mono text-sm font-bold text-swiss-crimson tabular-nums">01 /</span>
                  <span>Masalah</span>
                </h3>
                <p class="mt-3 text-sm leading-[1.65] text-swiss-body">
                  {{ project.story.problem || '-' }}
                </p>
              </div>

              <div class="py-6 md:py-8 md:px-8">
                <h3 class="font-display font-bold text-lg text-swiss-ink flex items-baseline gap-2.5">
                  <span class="font-mono text-sm font-bold text-swiss-crimson tabular-nums">02 /</span>
                  <span>Solusi</span>
                </h3>
                <p class="mt-3 text-sm leading-[1.65] text-swiss-body">
                  {{ project.story.solution || '-' }}
                </p>
              </div>

              <div class="py-6 md:py-8 md:pl-8">
                <h3 class="font-display font-bold text-lg text-swiss-ink flex items-baseline gap-2.5">
                  <span class="font-mono text-sm font-bold text-swiss-crimson tabular-nums">03 /</span>
                  <span>Dampak</span>
                </h3>
                <p class="mt-3 text-sm leading-[1.65] text-swiss-body">
                  {{ project.story.impact || '-' }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 3: Timeline, Team & Demo Credentials -->
        <section
          v-if="project.timeline?.length || project.team?.length || project.login_credentials?.length"
          class="bg-swiss-ground py-14 sm:py-20"
        >
          <div class="swiss-container">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <!-- Timeline Ledger (7 cols) -->
              <div v-if="project.timeline?.length" class="lg:col-span-7">
                <h2 class="font-display font-extrabold text-[22px] sm:text-[26px] tracking-[-0.025em] text-swiss-ink mb-6">
                  Timeline Pengembangan
                </h2>

                <ol class="border-t-2 border-b border-swiss-ink divide-y divide-swiss-hairline">
                  <li
                    v-for="(item, index) in project.timeline"
                    :key="index"
                    class="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <div class="sm:col-span-4 font-mono text-xs font-bold text-swiss-crimson uppercase tabular-nums">
                      {{ String(index + 1).padStart(2, '0') }} · {{ item.date || 'Tahap' }}
                    </div>
                    <div class="sm:col-span-8">
                      <h3 class="font-display font-bold text-base text-swiss-ink">
                        {{ item.title || item.event }}
                      </h3>
                      <p class="mt-1.5 text-sm leading-[1.6] text-swiss-body">
                        {{ item.description }}
                      </p>
                    </div>
                  </li>
                </ol>
              </div>

              <!-- Side Info: Team & Demo Credentials (5 cols, or full width if no timeline) -->
              <div
                class="flex flex-col gap-8"
                :class="project.timeline?.length ? 'lg:col-span-5' : 'lg:col-span-12 md:grid md:grid-cols-2'"
              >
                <!-- Team List -->
                <div v-if="project.team?.length" class="border border-swiss-ink/25 bg-swiss-ground p-6">
                  <h2 class="font-display font-extrabold text-lg text-swiss-ink pb-4 border-b border-swiss-hairline">
                    Tim Pengembang
                  </h2>
                  <ul class="divide-y divide-swiss-hairline">
                    <li
                      v-for="(member, idx) in project.team"
                      :key="member.name"
                      class="py-3.5 flex items-baseline justify-between gap-3"
                    >
                      <span class="font-display font-bold text-sm text-swiss-ink">
                        <span class="font-mono text-xs text-swiss-crimson mr-2 tabular-nums">{{ String(idx + 1).padStart(2, '0') }}</span>
                        {{ member.name }}
                      </span>
                      <span class="font-sans text-xs text-swiss-muted">{{ member.role }}</span>
                    </li>
                  </ul>
                </div>

                <!-- Demo Login Credentials -->
                <div
                  v-if="project.login_credentials?.length"
                  class="border border-swiss-ink bg-swiss-paper p-6"
                >
                  <h2 class="font-display font-extrabold text-lg text-swiss-ink flex items-center gap-2">
                    <KeyRound class="w-4 h-4 text-swiss-crimson" />
                    <span>Akun Demo Login</span>
                  </h2>
                  <p class="mt-1 text-xs text-swiss-muted">
                    Gunakan kredensial demo berikut untuk mencoba fitur aplikasi.
                  </p>

                  <div class="mt-4 space-y-3">
                    <div
                      v-for="(cred, idx) in project.login_credentials"
                      :key="idx"
                      class="bg-swiss-ground border border-swiss-hairline p-3.5 space-y-2 text-xs"
                    >
                      <div class="font-display font-bold text-swiss-ink">{{ cred.label }}</div>

                      <div class="flex items-center justify-between gap-2 font-mono">
                        <span class="text-swiss-muted">User:</span>
                        <code class="text-swiss-ink bg-swiss-paper px-2 py-0.5 truncate">{{ cred.username }}</code>
                        <button
                          type="button"
                          @click="copyToClipboard(cred.username, `user-${idx}`)"
                          aria-label="Salin username"
                          class="p-1 text-swiss-muted hover:text-swiss-ink cursor-pointer"
                        >
                          <Check v-if="copiedField === `user-${idx}`" class="w-3.5 h-3.5 text-swiss-teal" />
                          <Copy v-else class="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div class="flex items-center justify-between gap-2 font-mono">
                        <span class="text-swiss-muted">Pass:</span>
                        <code class="text-swiss-ink bg-swiss-paper px-2 py-0.5 truncate">
                          {{ showPasswords[idx] ? cred.password : '••••••••' }}
                        </code>
                        <div class="flex items-center gap-1">
                          <button
                            type="button"
                            @click="toggleShowPassword(idx)"
                            aria-label="Tampilkan atau sembunyikan sandi"
                            class="p-1 text-swiss-muted hover:text-swiss-ink cursor-pointer"
                          >
                            <Eye v-if="!showPasswords[idx]" class="w-3.5 h-3.5" />
                            <EyeOff v-else class="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            @click="copyToClipboard(cred.password, `pass-${idx}`)"
                            aria-label="Salin sandi"
                            class="p-1 text-swiss-muted hover:text-swiss-ink cursor-pointer"
                          >
                            <Check v-if="copiedField === `pass-${idx}`" class="w-3.5 h-3.5 text-swiss-teal" />
                            <Copy v-else class="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>

    <FooterComponent />

    <!-- Fullscreen Zoom Lightbox -->
    <Teleport to="body">
      <div
        v-if="isLightboxOpen && screenshotsList.length > 0"
        class="fixed inset-0 z-[100] flex flex-col justify-between bg-swiss-ink/95 p-4 sm:p-6 select-none text-white"
        @click="closeLightbox"
      >
        <div class="flex items-center justify-between gap-4 z-20" @click.stop>
          <div class="flex items-center gap-3">
            <span class="px-2.5 py-1 border border-white/20 bg-swiss-dark-surface text-xs font-mono font-bold tabular-nums">
              {{ String(currentScreenshot + 1).padStart(2, '0') }} / {{ String(screenshotsList.length).padStart(2, '0') }}
            </span>
            <span class="hidden sm:inline text-xs text-swiss-dark-ink font-medium truncate max-w-sm">
              {{ screenshotsList[currentScreenshot]?.caption }}
            </span>
          </div>

          <div class="flex items-center gap-2">
            <div class="flex items-center bg-swiss-dark-surface border border-white/20 p-0.5 gap-0.5">
              <button
                type="button"
                @click="zoomOut"
                :disabled="zoomLevel <= 1"
                aria-label="Perkecil"
                class="p-1.5 text-swiss-dark-ink hover:text-white disabled:opacity-30 cursor-pointer"
              >
                <ZoomOut class="w-4 h-4" />
              </button>
              <button
                type="button"
                @click="resetZoom"
                class="px-2 py-1 text-xs font-mono font-bold text-swiss-dark-crimson tabular-nums cursor-pointer"
              >
                {{ Math.round(zoomLevel * 100) }}%
              </button>
              <button
                type="button"
                @click="zoomIn"
                :disabled="zoomLevel >= 3"
                aria-label="Perbesar"
                class="p-1.5 text-swiss-dark-ink hover:text-white disabled:opacity-30 cursor-pointer"
              >
                <ZoomIn class="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              @click="toggleZoom"
              aria-label="Toggle zoom 2x"
              class="p-2 border border-white/20 bg-swiss-dark-surface text-swiss-dark-ink hover:text-white cursor-pointer"
            >
              <Maximize2 v-if="zoomLevel === 1" class="w-4 h-4" />
              <Minimize2 v-else class="w-4 h-4" />
            </button>

            <button
              type="button"
              @click="closeLightbox"
              aria-label="Tutup lightbox"
              class="p-2 bg-swiss-crimson hover:bg-white hover:text-swiss-ink border border-swiss-crimson text-white transition-colors cursor-pointer"
            >
              <X class="w-4 h-4" />
            </button>
          </div>
        </div>

        <div class="relative flex-1 flex items-center justify-center overflow-hidden my-4" @click.self="closeLightbox">
          <button
            v-if="screenshotsList.length > 1"
            type="button"
            @click.stop="prevScreenshot"
            aria-label="Gambar sebelumnya"
            class="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-swiss-dark-surface hover:bg-swiss-crimson border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft class="w-5 h-5" />
          </button>

          <button
            v-if="screenshotsList.length > 1"
            type="button"
            @click.stop="nextScreenshot"
            aria-label="Gambar berikutnya"
            class="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-swiss-dark-surface hover:bg-swiss-crimson border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight class="w-5 h-5" />
          </button>

          <div
            class="max-w-full max-h-[75vh] flex items-center justify-center transition-transform duration-200"
            :style="{ transform: `scale(${zoomLevel})`, cursor: zoomLevel > 1 ? 'grab' : 'zoom-in' }"
            @dblclick.stop="toggleZoom"
            @click.stop
          >
            <img
              :src="screenshotsList[currentScreenshot]?.url"
              :alt="screenshotsList[currentScreenshot]?.caption"
              class="max-w-full max-h-[75vh] object-contain border border-white/15"
              draggable="false"
            />
          </div>
        </div>

        <div class="z-20 text-center" @click.stop>
          <p class="text-xs sm:text-sm text-swiss-dark-ink">
            {{ screenshotsList[currentScreenshot]?.caption }}
          </p>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
