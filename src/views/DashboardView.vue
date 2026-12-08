<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useBugReport } from '@/composables/useBugReport'
import {
  LayoutDashboard,
  Images,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Home,
  Tag,
  ArrowUpRight,
  Bug
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const { FORM_URL } = useBugReport()

const isSidebarOpen = ref(true)
const isMobileMenuOpen = ref(false)

const menuItems = [
  {
    icon: LayoutDashboard,
    label: 'Dashboard',
    route: '/dashboard',
    active: computed(() => route.path === '/dashboard')
  },
  {
    icon: Images,
    label: 'Galeri Karya',
    route: '/dashboard/gallery',
    active: computed(() => route.path.startsWith('/dashboard/gallery'))
  },
  {
    icon: Tag,
    label: 'Kelola Kategori',
    route: '/dashboard/categories',
    active: computed(() => route.path === '/dashboard/categories')
  }
]

const adminUsername = computed(() => authStore.user?.username || 'smartonedev')
const adminInitial = computed(() => adminUsername.value.charAt(0).toUpperCase())
const currentTitle = computed(() => route.meta?.title || 'Dashboard')
const isChildPage = computed(() => route.path !== '/dashboard')

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const navigateTo = (targetRoute) => {
  router.push(targetRoute)
  isMobileMenuOpen.value = false
}
</script>

<template>
  <div class="swiss-surface min-h-dvh lg:h-dvh bg-swiss-ground text-swiss-ink flex flex-col lg:flex-row lg:overflow-hidden">
    <!-- Desktop Sidebar -->
    <aside
      class="hidden lg:flex flex-col bg-swiss-paper border-r border-swiss-ink/20 transition-[width] duration-200 h-dvh shrink-0"
      :class="isSidebarOpen ? 'w-64' : 'w-[76px]'"
    >
      <!-- Sidebar Header -->
      <div class="h-[68px] px-4 border-b border-swiss-ink/15 flex items-center justify-between gap-2">
        <router-link
          v-if="isSidebarOpen"
          to="/"
          class="flex items-center gap-2.5 min-w-0 group"
        >
          <img
            src="/assets/images/smartone-mark.png"
            alt="SmartOneDev"
            class="w-8 h-8 object-contain shrink-0"
          />
          <div class="leading-tight min-w-0">
            <span class="block font-display text-[15px] font-extrabold tracking-[-0.02em] text-swiss-ink truncate">
              SmartOneDev
            </span>
            <span class="block font-mono text-[11px] uppercase tracking-[0.1em] text-swiss-muted">
              Panel Admin
            </span>
          </div>
        </router-link>

        <router-link v-else to="/" class="mx-auto" aria-label="Beranda SmartOneDev">
          <img
            src="/assets/images/smartone-mark.png"
            alt="SmartOneDev"
            class="w-7 h-7 object-contain"
          />
        </router-link>

        <button
          v-if="isSidebarOpen"
          type="button"
          @click="toggleSidebar"
          aria-label="Perkecil sidebar"
          class="w-8 h-8 rounded-[2px] border border-swiss-ink/15 bg-swiss-ground flex items-center justify-center text-swiss-muted hover:text-swiss-ink hover:border-swiss-ink transition-colors shrink-0"
        >
          <ChevronLeft class="w-4 h-4" />
        </button>
      </div>

      <!-- Collapsed expand toggle -->
      <div v-if="!isSidebarOpen" class="px-3 pt-3 flex justify-center">
        <button
          type="button"
          @click="toggleSidebar"
          aria-label="Perluas sidebar"
          class="w-10 h-9 rounded-[2px] border border-swiss-ink/15 bg-swiss-ground flex items-center justify-center text-swiss-muted hover:text-swiss-ink hover:border-swiss-ink transition-colors"
        >
          <ChevronRight class="w-4 h-4" />
        </button>
      </div>

      <!-- Navigation -->
      <nav aria-label="Menu Admin" class="flex-1 p-3 overflow-y-auto flex flex-col justify-between gap-6">
        <div>
          <p
            v-if="isSidebarOpen"
            class="px-3 pb-2 font-mono text-[11px] uppercase tracking-[0.1em] text-swiss-muted"
          >
            Navigasi
          </p>
          <ul class="space-y-1">
            <li v-for="item in menuItems" :key="item.route">
              <button
                type="button"
                @click="navigateTo(item.route)"
                :title="!isSidebarOpen ? item.label : undefined"
                class="w-full min-h-[44px] flex items-center gap-3 px-3 rounded-[2px] text-sm transition-colors border-l-[3px]"
                :class="[
                  isSidebarOpen ? 'justify-start' : 'justify-center px-0',
                  item.active.value
                    ? 'bg-swiss-ink text-white font-semibold border-l-swiss-crimson'
                    : 'text-swiss-body font-medium border-l-transparent hover:bg-swiss-paper-hover hover:text-swiss-ink'
                ]"
              >
                <component :is="item.icon" class="w-4 h-4 shrink-0" />
                <span v-if="isSidebarOpen" class="truncate">{{ item.label }}</span>
              </button>
            </li>
          </ul>
        </div>

        <!-- External Utility Links -->
        <div class="pt-4 border-t border-swiss-ink/15 space-y-1">
          <p
            v-if="isSidebarOpen"
            class="px-3 pb-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-swiss-muted"
          >
            Pintasan
          </p>
          <router-link
            to="/"
            :title="!isSidebarOpen ? 'Lihat Situs Publik' : undefined"
            class="w-full min-h-[40px] flex items-center gap-3 px-3 rounded-[2px] text-xs font-medium text-swiss-body hover:bg-swiss-paper-hover hover:text-swiss-ink transition-colors"
            :class="!isSidebarOpen ? 'justify-center px-0' : ''"
          >
            <ArrowUpRight class="w-4 h-4 shrink-0 text-swiss-muted" />
            <span v-if="isSidebarOpen" class="truncate">Lihat Situs Publik</span>
          </router-link>
          <a
            :href="FORM_URL"
            target="_blank"
            rel="noopener noreferrer"
            :title="!isSidebarOpen ? 'Laporkan Masalah' : undefined"
            class="w-full min-h-[40px] flex items-center gap-3 px-3 rounded-[2px] text-xs font-medium text-swiss-body hover:bg-swiss-paper-hover hover:text-swiss-ink transition-colors"
            :class="!isSidebarOpen ? 'justify-center px-0' : ''"
          >
            <Bug class="w-4 h-4 shrink-0 text-swiss-muted" />
            <span v-if="isSidebarOpen" class="truncate">Laporkan Masalah</span>
          </a>
        </div>
      </nav>

      <!-- Account & Logout -->
      <div class="p-3 border-t border-swiss-ink/15 bg-swiss-ground/60">
        <div v-if="isSidebarOpen" class="flex items-center gap-3 px-2 pb-3 mb-2 border-b border-swiss-ink/10">
          <div class="w-9 h-9 rounded-[2px] bg-swiss-ink text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
            {{ adminInitial }}
          </div>
          <div class="min-w-0 leading-tight">
            <p class="text-sm font-semibold text-swiss-ink truncate">Admin</p>
            <p class="font-mono text-[11px] text-swiss-muted truncate">{{ adminUsername }}</p>
          </div>
        </div>
        <button
          type="button"
          @click="handleLogout"
          :title="!isSidebarOpen ? 'Logout' : undefined"
          class="w-full min-h-[44px] flex items-center gap-3 px-3 rounded-[2px] text-sm font-medium text-swiss-body border border-transparent hover:border-swiss-crimson/30 hover:bg-swiss-crimson-tint hover:text-swiss-crimson transition-colors"
          :class="!isSidebarOpen ? 'justify-center px-0' : ''"
        >
          <LogOut class="w-4 h-4 shrink-0" />
          <span v-if="isSidebarOpen">Logout</span>
        </button>
      </div>
    </aside>

    <!-- Mobile Sticky Top Bar & Menu -->
    <header class="lg:hidden sticky top-0 z-40 bg-swiss-ground border-b border-swiss-ink/20">
      <div class="h-[60px] px-4 flex items-center justify-between gap-3">
        <router-link to="/dashboard" class="flex items-center gap-2.5 min-w-0">
          <img
            src="/assets/images/smartone-mark.png"
            alt="SmartOneDev"
            class="w-7 h-7 object-contain shrink-0"
          />
          <div class="leading-tight min-w-0">
            <span class="block font-display text-sm font-extrabold tracking-[-0.02em] text-swiss-ink">
              SmartOneDev
            </span>
            <span class="block font-mono text-[11px] uppercase tracking-[0.1em] text-swiss-muted">
              Panel Admin
            </span>
          </div>
        </router-link>

        <button
          type="button"
          @click="toggleMobileMenu"
          :aria-expanded="isMobileMenuOpen"
          aria-label="Buka menu navigasi admin"
          class="w-11 h-11 rounded-[2px] border border-swiss-ink/25 bg-swiss-ground flex items-center justify-center text-swiss-ink hover:border-swiss-ink transition-colors"
        >
          <Menu v-if="!isMobileMenuOpen" class="w-5 h-5" />
          <X v-else class="w-5 h-5" />
        </button>
      </div>

      <!-- Mobile Dropdown Drawer -->
      <div
        v-if="isMobileMenuOpen"
        class="bg-swiss-paper border-t border-swiss-ink/15 border-b-2 border-b-swiss-ink px-4 py-4"
      >
        <nav class="space-y-1">
          <button
            v-for="item in menuItems"
            :key="item.route"
            type="button"
            @click="navigateTo(item.route)"
            class="w-full min-h-[44px] flex items-center gap-3 px-3.5 rounded-[2px] text-sm transition-colors border-l-[3px]"
            :class="[
              item.active.value
                ? 'bg-swiss-ink text-white font-semibold border-l-swiss-crimson'
                : 'text-swiss-body font-medium border-l-transparent hover:bg-swiss-paper-hover hover:text-swiss-ink'
            ]"
          >
            <component :is="item.icon" class="w-4 h-4 shrink-0" />
            <span>{{ item.label }}</span>
          </button>

          <div class="pt-3 mt-3 border-t border-swiss-ink/15 space-y-1">
            <router-link
              to="/"
              @click="isMobileMenuOpen = false"
              class="w-full min-h-[44px] flex items-center gap-3 px-3.5 rounded-[2px] text-sm font-medium text-swiss-body hover:bg-swiss-paper-hover hover:text-swiss-ink transition-colors"
            >
              <ArrowUpRight class="w-4 h-4 shrink-0 text-swiss-muted" />
              <span>Lihat Situs Publik</span>
            </router-link>
            <a
              :href="FORM_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full min-h-[44px] flex items-center gap-3 px-3.5 rounded-[2px] text-sm font-medium text-swiss-body hover:bg-swiss-paper-hover hover:text-swiss-ink transition-colors"
            >
              <Bug class="w-4 h-4 shrink-0 text-swiss-muted" />
              <span>Laporkan Masalah</span>
            </a>
            <button
              type="button"
              @click="handleLogout"
              class="w-full min-h-[44px] flex items-center gap-3 px-3.5 rounded-[2px] text-sm font-medium text-swiss-crimson hover:bg-swiss-crimson-tint transition-colors"
            >
              <LogOut class="w-4 h-4 shrink-0" />
              <span>Logout ({{ adminUsername }})</span>
            </button>
          </div>
        </nav>
      </div>
    </header>

    <!-- Main Scrollable Workspace -->
    <div class="flex-1 min-w-0 flex flex-col lg:h-dvh lg:overflow-y-auto bg-swiss-ground">
      <!-- Top Context & Breadcrumb Strip -->
      <div class="border-b border-swiss-ink/15 bg-swiss-ground px-4 sm:px-6 lg:px-8 min-h-[52px] lg:h-[68px] flex items-center justify-between gap-4 shrink-0">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs sm:text-sm text-swiss-muted min-w-0">
          <router-link
            to="/dashboard"
            class="inline-flex items-center gap-1.5 hover:text-swiss-ink transition-colors shrink-0"
          >
            <Home class="w-4 h-4" />
            <span class="hidden sm:inline">Admin</span>
          </router-link>
          <ChevronRight class="w-3.5 h-3.5 shrink-0 text-swiss-muted/70" />
          <template v-if="isChildPage && route.path.startsWith('/dashboard/gallery/')">
            <router-link
              to="/dashboard/gallery"
              class="hover:text-swiss-ink transition-colors shrink-0"
            >
              Galeri Karya
            </router-link>
            <ChevronRight class="w-3.5 h-3.5 shrink-0 text-swiss-muted/70" />
          </template>
          <span class="font-semibold text-swiss-ink truncate">{{ currentTitle }}</span>
        </nav>

        <router-link
          to="/"
          class="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.08em] text-swiss-muted hover:text-swiss-ink transition-colors shrink-0"
        >
          <span>Lihat Situs</span>
          <ArrowUpRight class="w-3.5 h-3.5" />
        </router-link>
      </div>

      <!-- Page Outlet -->
      <main class="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <router-view />
      </main>
    </div>
  </div>
</template>
