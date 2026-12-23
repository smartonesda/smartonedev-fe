<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ArrowRight,
  ArrowUpRight,
  Copy,
  Check,
  Globe,
  Smartphone,
  Cpu,
  GitBranch,
} from 'lucide-vue-next'
import { useProjectStore } from '@/modules/karya/stores/useProjectStore.js'
import guidebooksData from '@/modules/learn/data/guidebooks.js'

const projectStore = useProjectStore()

const stageTabs = [
  { id: 'config', num: '01', label: 'SmartOneDev.ts', shortLabel: 'Ekosistem' },
  { id: 'tracks', num: '02', label: 'Disiplin RPL', shortLabel: 'Disiplin' },
  { id: 'workflow', num: '03', label: 'Alur Git', shortLabel: 'Alur Git' },
]

const activeTab = ref('config')

const liveProjectCount = computed(() =>
  projectStore.projects && projectStore.projects.length > 0 ? projectStore.projects.length : 0,
)

const disciplines = [
  {
    code: '01',
    name: 'Web Engineering',
    stack: 'HTML5 · TypeScript · Vue 3 · Node.js · Laravel',
    icon: Globe,
  },
  {
    code: '02',
    name: 'Mobile Apps',
    stack: 'Flutter · Dart · REST API · Firebase',
    icon: Smartphone,
  },
  {
    code: '03',
    name: 'IoT & Embedded',
    stack: 'ESP32 · C++ · MQTT · RFID & Sensor',
    icon: Cpu,
  },
  {
    code: '04',
    name: 'Open Source & Git',
    stack: 'Branching · Pull Request · Code Review',
    icon: GitBranch,
  },
]

const cloneCommand = 'git clone https://github.com/smartonesda/guidebook.git'
const copied = ref(false)

const copyClone = async () => {
  try {
    await navigator.clipboard.writeText(cloneCommand)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = false
  }
}

onMounted(() => {
  if (projectStore.projects.length === 0) {
    requestAnimationFrame(() => {
      setTimeout(() => {
        if (projectStore.projects.length === 0) {
          projectStore.fetchProjects().catch(() => {
            // Handled gracefully
          })
        }
      }, 0)
    })
  }
})
</script>

<template>
  <section id="beranda" class="bg-swiss-ground border-b-2 border-swiss-ink scroll-mt-20">
    <div class="swiss-container py-5 sm:py-10 lg:py-12 xl:py-14">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 xl:gap-12 items-center">
        <!-- LEFT COLUMN: Symmetric Centered on Mobile/Tablet, Asymmetric Editorial on Desktop (6 cols) -->
        <div
          class="lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <h1
            class="font-display font-black text-swiss-ink tracking-[-0.036em] leading-[1.15] text-[clamp(2.25rem,4.7vw,4.2rem)] text-balance"
          >
            Bangun Kode,<br />
            Rilis
            <span
              class="inline-block bg-swiss-crimson text-white px-2.5 sm:px-3 py-0.5 rounded-[2px] leading-[1.04] align-baseline"
            >
              Karya Nyata </span
            ><br />
            Siswa RPL
          </h1>

          <p
            class="mt-3.5 sm:mt-5 text-[14.5px] sm:text-[16.5px] leading-[1.58] sm:leading-[1.62] text-swiss-body max-w-[46ch] mx-auto lg:mx-0"
          >
            Ruang rekayasa perangkat lunak terbuka SMKS Antartika 1 Sidoarjo untuk belajar lewat
            guidebook resmi, merilis aplikasi siswa, dan berkolaborasi langsung di GitHub.
          </p>

          <!-- Primary & Secondary Actions -->
          <div
            class="mt-5 sm:mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 w-full sm:w-auto"
          >
            <RouterLink
              to="/karya"
              data-hero-action
              class="swiss-btn-primary !min-h-[44px] sm:!min-h-[48px] !px-5 sm:!px-6 !text-[14px] sm:!text-[15px]"
            >
              <span>Jelajahi Karya</span>
              <ArrowRight class="w-4 h-4" />
            </RouterLink>

            <RouterLink
              to="/learn"
              class="swiss-btn-outline !min-h-[44px] sm:!min-h-[48px] !px-4 sm:!px-5 !text-[14px] sm:!text-[15px]"
            >
              <span>Mulai Belajar</span>
            </RouterLink>

            <RouterLink
              to="/tracker"
              class="inline-flex items-center gap-1 min-h-[40px] sm:min-h-[44px] px-1 text-[13.5px] sm:text-[14px] font-semibold text-swiss-ink hover:text-swiss-crimson underline decoration-swiss-hairline hover:decoration-swiss-crimson transition-colors"
            >
              <span>Tracker Lomba</span>
              <ArrowUpRight class="w-4 h-4" />
            </RouterLink>
          </div>

          <!-- Truthful Live Ecosystem Index Strip -->
          <dl
            class="mt-5 pt-4 sm:mt-8 sm:pt-6 border-t border-swiss-hairline w-full max-w-md lg:max-w-none mx-auto lg:mx-0 grid grid-cols-3 text-center lg:text-left"
          >
            <div class="px-2 sm:px-4 lg:pl-0 lg:pr-5">
              <dt class="font-sans text-xs font-medium text-swiss-muted">Disiplin RPL</dt>
              <dd
                class="mt-1 font-display font-black text-[22px] sm:text-[26px] tracking-[-0.03em] text-swiss-ink tabular-nums leading-none"
              >
                04
              </dd>
            </div>
            <div class="border-l border-swiss-hairline px-2 sm:px-4 lg:px-5">
              <dt class="font-sans text-xs font-medium text-swiss-muted">Guidebook</dt>
              <dd
                class="mt-1 font-display font-black text-[22px] sm:text-[26px] tracking-[-0.03em] text-swiss-ink tabular-nums leading-none"
              >
                {{ String(guidebooksData.length).padStart(2, '0') }}
              </dd>
            </div>
            <div class="border-l border-swiss-hairline px-2 sm:px-4 lg:pl-5 lg:pr-0">
              <dt class="font-sans text-xs font-medium text-swiss-muted">Repositori</dt>
              <dd
                class="mt-1 font-display font-black text-[20px] sm:text-[24px] tracking-[-0.03em] text-swiss-crimson leading-none"
              >
                Open
              </dd>
            </div>
          </dl>
        </div>

        <!-- RIGHT COLUMN: Sculptural RPL Ecosystem Architectural Stage (6 cols, centered max-w on tablet) -->
        <div data-hero-thesis class="lg:col-span-6 w-full max-w-2xl mx-auto lg:max-w-none lg:mx-0">
          <!-- Outer Sculptural Architectural Frame with Signal Crimson Edge Backing -->
          <div class="relative pt-2.5 pl-2.5 sm:pt-3 sm:pl-3">
            <!-- Solid Geometric Crimson Structural Backing (echoes bold geometric energy cleanly without soft blur) -->
            <div
              class="absolute top-0 left-0 w-24 h-24 sm:w-28 sm:h-28 bg-swiss-crimson pointer-events-none"
              aria-hidden="true"
            ></div>
            <div
              class="absolute bottom-0 right-0 w-full h-full border border-swiss-hairline bg-swiss-paper -z-10 pointer-events-none"
              aria-hidden="true"
            ></div>

            <!-- Main Carbon Architectural Panel -->
            <div class="relative bg-swiss-ink text-white border border-swiss-ink">
              <!-- Interactive Stage Tab Bar -->
              <div
                role="tablist"
                aria-label="Arsitektur Ekosistem SmartOneDev"
                class="grid grid-cols-3 border-b border-white/15 bg-swiss-dark-surface"
              >
                <button
                  v-for="tab in stageTabs"
                  :key="tab.id"
                  :id="`hero-tab-${tab.id}`"
                  type="button"
                  role="tab"
                  :aria-selected="activeTab === tab.id"
                  :aria-controls="`hero-panel-${tab.id}`"
                  @click="activeTab = tab.id"
                  class="relative min-h-[48px] px-2.5 sm:px-4 text-left flex items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer border-r border-white/10 last:border-r-0"
                  :class="
                    activeTab === tab.id
                      ? 'bg-swiss-ink text-white'
                      : 'text-swiss-dark-muted hover:text-white hover:bg-white/[0.03]'
                  "
                >
                  <span
                    class="font-mono text-[10.5px] sm:text-[11px] font-bold tabular-nums shrink-0"
                    :class="
                      activeTab === tab.id ? 'text-swiss-dark-crimson' : 'text-swiss-dark-muted'
                    "
                  >
                    {{ tab.num }}
                  </span>
                  <span
                    class="text-[12px] sm:text-[13px] font-bold truncate"
                    :class="tab.id === 'config' ? 'sm:font-mono font-sans' : 'font-sans'"
                  >
                    <span class="sm:hidden">{{ tab.shortLabel }}</span>
                    <span class="hidden sm:inline">{{ tab.label }}</span>
                  </span>
                  <span
                    v-if="activeTab === tab.id"
                    class="absolute inset-x-0 bottom-0 h-[2px] bg-swiss-crimson"
                    aria-hidden="true"
                  ></span>
                </button>
              </div>

              <!-- TAB 01: INTERACTIVE TYPESCRIPT ECOSYSTEM SPECIFICATION -->
              <div
                v-if="activeTab === 'config'"
                id="hero-panel-config"
                role="tabpanel"
                aria-labelledby="hero-tab-config"
                class="p-3.5 sm:p-6 flex flex-col justify-between sm:min-h-[372px]"
              >
                <!-- Clean Code Spec Frame with Interactive Clickable Route Strings -->
                <div
                  class="bg-swiss-dark-surface border border-white/12 p-3 sm:p-5 font-mono text-[10.5px] xs:text-[11.5px] sm:text-[13px] leading-[1.72] sm:leading-[1.78] overflow-x-auto whitespace-nowrap"
                >
                  <div class="text-swiss-dark-muted mb-1">
                    // smartonedev.smkantartika1sda.sch.id
                  </div>
                  <div>
                    <span class="text-swiss-dark-crimson">export const</span>
                    <span class="text-white font-semibold"> smartOneDev</span>
                    <span class="text-swiss-dark-muted"> = {</span>
                  </div>
                  <div class="pl-4">
                    <span class="text-swiss-dark-muted">sekolah: </span>
                    <span class="text-swiss-dark-ink">'SMKS Antartika 1 Sidoarjo'</span>,
                  </div>
                  <div class="pl-4">
                    <span class="text-swiss-dark-muted">jurusan: </span>
                    <span class="text-swiss-dark-ink">'Rekayasa Perangkat Lunak'</span>,
                  </div>
                  <div class="pl-4">
                    <span class="text-swiss-dark-muted">fokus: </span>
                    <span class="text-white">['Web', 'Mobile', 'IoT', 'Open Source']</span>,
                  </div>
                  <div class="pl-4">
                    <span class="text-swiss-dark-muted">portal: {</span>
                  </div>
                  <div class="pl-8">
                    <span class="text-swiss-dark-muted">karya: </span>
                    <RouterLink
                      to="/karya"
                      class="text-emerald-400 underline decoration-emerald-400/45 hover:decoration-emerald-400"
                      >'/karya'</RouterLink
                    >,
                    <span v-if="liveProjectCount > 0" class="text-swiss-dark-muted">
                      // {{ String(liveProjectCount).padStart(2, '0') }} rilis</span
                    >
                  </div>
                  <div class="pl-8">
                    <span class="text-swiss-dark-muted">learn: </span>
                    <RouterLink
                      to="/learn"
                      class="text-emerald-400 underline decoration-emerald-400/45 hover:decoration-emerald-400"
                      >'/learn'</RouterLink
                    >,
                    <span class="text-swiss-dark-muted">
                      // {{ String(guidebooksData.length).padStart(2, '0') }} guidebook</span
                    >
                  </div>
                  <div class="pl-8">
                    <span class="text-swiss-dark-muted">tracker: </span>
                    <RouterLink
                      to="/tracker"
                      class="text-emerald-400 underline decoration-emerald-400/45 hover:decoration-emerald-400"
                      >'/tracker'</RouterLink
                    >,
                  </div>
                  <div class="pl-8">
                    <span class="text-swiss-dark-muted">github: </span>
                    <a
                      href="https://github.com/smartonesda"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-swiss-dark-crimson underline decoration-swiss-dark-crimson/45 hover:decoration-swiss-dark-crimson"
                      >'github.com/smartonesda'</a
                    >
                  </div>
                  <div class="pl-4 text-swiss-dark-muted">},</div>
                  <div class="text-swiss-dark-muted">
                    } <span class="text-swiss-dark-crimson">as const</span>;
                  </div>
                </div>

                <!-- Interactive Quick-Jump Bar Inside Stage -->
                <div
                  class="mt-4 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3"
                >
                  <div class="flex items-center gap-2.5">
                    <img
                      src="/assets/images/smartone-mark-80.png"
                      alt=""
                      width="20"
                      height="20"
                      decoding="async"
                      aria-hidden="true"
                      class="w-5 h-5 object-contain shrink-0"
                    />
                    <span class="font-sans text-xs font-semibold text-swiss-dark-ink">
                      Lab Rekayasa Perangkat Lunak · Sidoarjo
                    </span>
                  </div>

                  <button
                    type="button"
                    @click="activeTab = 'tracks'"
                    class="inline-flex items-center gap-1 font-sans text-xs font-bold text-white hover:text-swiss-dark-crimson transition-colors cursor-pointer"
                  >
                    <span>Lihat 4 Disiplin RPL</span>
                    <ArrowRight class="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <!-- TAB 02: 4 REAL RPL ENGINEERING DISCIPLINES -->
              <div
                v-else-if="activeTab === 'tracks'"
                id="hero-panel-tracks"
                role="tabpanel"
                aria-labelledby="hero-tab-tracks"
                class="p-5 sm:p-6 flex flex-col justify-between min-h-[372px]"
              >
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    v-for="item in disciplines"
                    :key="item.code"
                    class="bg-swiss-dark-surface border border-white/15 p-4 flex flex-col justify-between gap-3 hover:border-swiss-crimson/70 transition-colors"
                  >
                    <div class="flex items-center justify-between gap-2">
                      <span
                        class="font-mono text-xs font-bold text-swiss-dark-crimson tabular-nums"
                      >
                        {{ item.code }}
                      </span>
                      <component :is="item.icon" class="w-4 h-4 text-swiss-dark-muted" />
                    </div>
                    <div>
                      <h2 class="font-display font-bold text-[15.5px] text-white leading-snug">
                        {{ item.name }}
                      </h2>
                      <p class="mt-1.5 font-mono text-[11px] leading-[1.5] text-swiss-dark-muted">
                        {{ item.stack }}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  class="mt-4 pt-4 border-t border-white/15 flex items-center justify-between gap-3"
                >
                  <span class="font-sans text-xs text-swiss-dark-muted">
                    Kurikulum praktik berbasis proyek nyata
                  </span>
                  <RouterLink
                    to="/learn"
                    class="inline-flex items-center gap-1 text-xs font-bold text-white hover:text-swiss-dark-crimson transition-colors"
                  >
                    <span>Buka Learn Center</span>
                    <ArrowRight class="w-3.5 h-3.5" />
                  </RouterLink>
                </div>
              </div>

              <!-- TAB 03: VERIFIED OPEN-SOURCE GIT CONTRIBUTION FLOW -->
              <div
                v-else
                id="hero-panel-workflow"
                role="tabpanel"
                aria-labelledby="hero-tab-workflow"
                class="p-5 sm:p-6 flex flex-col justify-between min-h-[372px]"
              >
                <div class="space-y-4">
                  <div class="bg-swiss-dark-surface border border-white/15 p-4">
                    <div
                      class="flex items-center justify-between gap-3 pb-3 border-b border-white/10"
                    >
                      <span class="font-sans text-xs font-semibold text-swiss-dark-ink">
                        Repositori Guidebook SmartOneDev
                      </span>
                      <button
                        type="button"
                        @click="copyClone"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 border border-white/20 text-xs font-medium text-white hover:bg-white hover:text-swiss-ink transition-colors cursor-pointer"
                      >
                        <Check v-if="copied" class="w-3.5 h-3.5 text-emerald-400" />
                        <Copy v-else class="w-3.5 h-3.5" />
                        <span>{{ copied ? 'Tersalin' : 'Salin' }}</span>
                      </button>
                    </div>
                    <pre
                      class="mt-3 font-mono text-xs leading-[1.7] text-swiss-dark-ink whitespace-pre-wrap break-all sm:whitespace-pre sm:break-normal"
                    ><code><span class="text-swiss-dark-crimson">$</span> {{ cloneCommand }}
<span class="text-swiss-dark-crimson">$</span> cd guidebook
<span class="text-swiss-dark-crimson">$</span> git checkout -b feat/materi-baru</code></pre>
                  </div>

                  <ol
                    class="border-t border-b border-white/15 divide-y divide-white/15 text-xs sm:text-[13px]"
                  >
                    <li class="py-2.5 flex items-baseline gap-3">
                      <span class="font-mono font-bold text-swiss-dark-crimson tabular-nums"
                        >01</span
                      >
                      <span class="text-white font-semibold">Fork &amp; Clone</span>
                      <span class="text-swiss-dark-muted ml-auto">github.com/smartonesda</span>
                    </li>
                    <li class="py-2.5 flex items-baseline gap-3">
                      <span class="font-mono font-bold text-swiss-dark-crimson tabular-nums"
                        >02</span
                      >
                      <span class="text-white font-semibold">Feature Branch</span>
                      <span class="text-swiss-dark-muted ml-auto">Commit terstruktur</span>
                    </li>
                    <li class="py-2.5 flex items-baseline gap-3">
                      <span class="font-mono font-bold text-swiss-dark-crimson tabular-nums"
                        >03</span
                      >
                      <span class="text-white font-semibold">Pull Request &amp; Review</span>
                      <span class="text-swiss-dark-muted ml-auto">Mentoring lintas kelas</span>
                    </li>
                  </ol>
                </div>

                <div
                  class="mt-4 pt-4 border-t border-white/15 flex items-center justify-between gap-3"
                >
                  <RouterLink
                    to="/tracker"
                    class="font-sans text-xs font-medium text-swiss-dark-ink hover:text-white transition-colors"
                  >
                    Tracker Lomba RPL &rarr;
                  </RouterLink>
                  <a
                    href="https://github.com/smartonesda"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 text-xs font-bold text-white hover:text-swiss-dark-crimson transition-colors"
                  >
                    <span>Buka Organisasi GitHub</span>
                    <ArrowUpRight class="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
