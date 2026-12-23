<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useBugReport } from '@/composables/useBugReport'
import { useSeoMeta } from '@/composables/useSeoMeta'
import {
  Eye,
  EyeOff,
  Lock,
  User,
  AlertCircle,
  Loader2,
  ShieldAlert,
  ArrowLeft,
  ArrowUpRight,
  X
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const { FORM_URL } = useBugReport()

useSeoMeta({
  title: 'Login Admin',
  description: 'Panel autentikasi admin SmartOneDev SMKS Antartika 1 Sidoarjo.',
  path: '/login',
  robots: 'noindex, nofollow',
})

const username = ref('')
const password = ref('')
const showPassword = ref(false)
const isLoading = ref(false)
const error = ref('')
const sessionExpiredMsg = ref('')

const isFormValid = computed(() => {
  return username.value.trim() !== '' && password.value.trim() !== ''
})

// Check if redirected due to session expiry
onMounted(() => {
  if (route.query.sessionExpired === 'true') {
    sessionExpiredMsg.value = 'Sesi Anda telah berakhir. Silakan login kembali.'
    // Clean the URL query param
    router.replace({ name: 'login', query: {} })
    // Auto-dismiss after 8 seconds
    setTimeout(() => {
      sessionExpiredMsg.value = ''
    }, 8000)
  }
})

const handleLogin = async () => {
  if (!isFormValid.value) return

  error.value = ''
  sessionExpiredMsg.value = ''
  isLoading.value = true

  try {
    const result = await authStore.login(username.value, password.value)
    if (result.success) {
      const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/dashboard')
        ? route.query.redirect
        : '/dashboard'
      router.push(redirect)
    } else {
      error.value = result.message || 'Login gagal. Periksa kembali username dan password.'
    }
  } catch (err) {
    error.value = 'Terjadi kesalahan. Silakan coba lagi.'
  } finally {
    isLoading.value = false
  }
}

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

useSeoMeta({
  title: 'Login Admin',
  description: 'Halaman login admin SmartOneDev. Akses dashboard pengelolaan konten komunitas RPL SMKS Antartika 1 Sidoarjo.',
  path: '/login',
})
</script>

<template>
  <div class="swiss-surface min-h-dvh bg-swiss-paper flex flex-col">
    <!-- Top Utility Header -->
    <header class="bg-swiss-ground border-b border-swiss-ink/20">
      <div class="swiss-container h-[68px] flex items-center justify-between gap-4">
        <router-link to="/" class="inline-flex items-center gap-3 group min-w-0">
          <img
            src="/assets/images/smartone-mark.png"
            alt="SmartOneDev"
            class="w-8 h-8 object-contain shrink-0"
          />
          <div class="leading-tight min-w-0">
            <span class="block font-display text-[15px] font-extrabold tracking-[-0.02em] text-swiss-ink">
              SmartOneDev
            </span>
            <span class="block font-mono text-[11px] uppercase tracking-[0.1em] text-swiss-muted truncate">
              RPL — SMKS Antartika 1 Sidoarjo
            </span>
          </div>
        </router-link>

        <router-link
          to="/"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-swiss-body hover:text-swiss-ink transition-colors shrink-0"
        >
          <ArrowLeft class="w-4 h-4" />
          <span>Beranda</span>
        </router-link>
      </div>
    </header>

    <!-- Main Centered Auth Panel -->
    <main class="flex-1 flex items-center justify-center px-4 py-10 sm:py-16">
      <div class="w-full max-w-[440px]">
        <!-- Auth Card -->
        <div class="bg-swiss-ground border border-swiss-ink/20 border-t-[3px] border-t-swiss-ink p-6 sm:p-9">
          <div class="mb-7 pb-6 border-b border-swiss-ink/15">
            <h1 class="font-display text-[1.75rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-swiss-ink">
              Login Admin
            </h1>
            <p class="mt-2 text-sm text-swiss-body leading-relaxed text-pretty">
              Masuk untuk mengelola galeri karya siswa dan kategori SmartOneDev.
            </p>
          </div>

          <!-- Session Expired Alert -->
          <Transition name="fade-alert">
            <div
              v-if="sessionExpiredMsg"
              role="status"
              class="mb-6 p-3.5 bg-amber-50 border border-amber-300 border-l-[3px] border-l-amber-600 flex items-start gap-3 text-amber-950"
            >
              <ShieldAlert class="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
              <span class="text-sm font-medium leading-snug flex-1">{{ sessionExpiredMsg }}</span>
              <button
                type="button"
                @click="sessionExpiredMsg = ''"
                aria-label="Tutup pesan"
                class="p-0.5 text-amber-700 hover:text-amber-950 transition-colors"
              >
                <X class="w-4 h-4" />
              </button>
            </div>
          </Transition>

          <!-- Error Alert -->
          <div
            v-if="error"
            role="alert"
            class="mb-6 p-3.5 bg-swiss-crimson-tint border border-swiss-crimson/30 border-l-[3px] border-l-swiss-crimson flex items-start gap-3 text-swiss-crimson-dark"
          >
            <AlertCircle class="w-4 h-4 shrink-0 mt-0.5 text-swiss-crimson" />
            <span class="text-sm font-medium leading-snug">{{ error }}</span>
          </div>

          <form @submit.prevent="handleLogin" class="space-y-5">
            <!-- Username Field -->
            <div>
              <label for="username" class="block text-sm font-semibold text-swiss-ink mb-2">
                Username
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-swiss-muted">
                  <User class="w-4 h-4" />
                </div>
                <input
                  id="username"
                  v-model="username"
                  type="text"
                  placeholder="Masukkan username"
                  class="w-full min-h-[44px] pl-10 pr-4 py-2.5 bg-swiss-ground border border-swiss-ink/30 rounded-[2px] text-sm text-swiss-ink placeholder:text-swiss-muted focus:outline-none focus:border-swiss-ink focus:ring-1 focus:ring-swiss-ink transition-colors disabled:bg-swiss-paper disabled:text-swiss-muted"
                  :disabled="isLoading"
                  autocomplete="username"
                />
              </div>
            </div>

            <!-- Password Field -->
            <div>
              <label for="password" class="block text-sm font-semibold text-swiss-ink mb-2">
                Password
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-swiss-muted">
                  <Lock class="w-4 h-4" />
                </div>
                <input
                  id="password"
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="Masukkan password"
                  class="w-full min-h-[44px] pl-10 pr-12 py-2.5 bg-swiss-ground border border-swiss-ink/30 rounded-[2px] text-sm text-swiss-ink placeholder:text-swiss-muted focus:outline-none focus:border-swiss-ink focus:ring-1 focus:ring-swiss-ink transition-colors disabled:bg-swiss-paper disabled:text-swiss-muted"
                  :disabled="isLoading"
                  autocomplete="current-password"
                />
                <button
                  type="button"
                  @click="togglePassword"
                  :aria-label="showPassword ? 'Sembunyikan password' : 'Tampilkan password'"
                  class="absolute inset-y-0 right-0 px-3 flex items-center text-swiss-muted hover:text-swiss-ink transition-colors"
                >
                  <Eye v-if="!showPassword" class="w-4 h-4" />
                  <EyeOff v-else class="w-4 h-4" />
                </button>
              </div>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              :disabled="!isFormValid || isLoading"
              class="swiss-btn-primary w-full mt-2 disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:bg-swiss-crimson disabled:hover:border-swiss-crimson"
            >
              <Loader2 v-if="isLoading" class="w-4 h-4 animate-spin" />
              <span>{{ isLoading ? 'Memproses...' : 'Masuk ke Dashboard' }}</span>
            </button>
          </form>
        </div>

        <!-- Secondary Utility Footer -->
        <div class="mt-4 flex items-center justify-between gap-4 px-1 text-xs text-swiss-muted">
          <span class="font-mono uppercase tracking-[0.08em]">Akses Pengurus RPL</span>
          <a
            :href="FORM_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 font-medium text-swiss-body hover:text-swiss-crimson transition-colors"
          >
            <span>Laporkan Masalah</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* Override browser autofill styling for crisp light inputs */
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
input:-webkit-autofill:active {
  -webkit-box-shadow: 0 0 0 30px #ffffff inset !important;
  -webkit-text-fill-color: #0e1116 !important;
  caret-color: #0e1116;
}

.fade-alert-enter-active,
.fade-alert-leave-active {
  transition: opacity 0.2s ease;
}

.fade-alert-enter-from,
.fade-alert-leave-to {
  opacity: 0;
}
</style>
