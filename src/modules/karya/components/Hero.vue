<script setup>
defineProps({
  totalProjects: {
    type: Number,
    default: 0,
  },
  totalCategories: {
    type: Number,
    default: 0,
  },
  openCollabCount: {
    type: Number,
    default: 0,
  },
})

const pad = (val) => String(Math.max(0, Number(val) || 0)).padStart(2, '0')
</script>

<template>
  <header class="bg-swiss-ground border-b-2 border-swiss-ink">
    <div class="swiss-container py-10 sm:py-14 lg:py-16">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-end text-center lg:text-left">
        <div class="lg:col-span-7 flex flex-col items-center lg:items-start">
          <h1 class="font-display font-black uppercase text-swiss-ink tracking-[-0.035em] leading-[0.95] text-[clamp(2.25rem,5vw,4.35rem)] text-balance">
            Galeri Karya<br />
            <span class="inline-block bg-swiss-crimson text-white px-2.5 sm:px-3 py-0.5 rounded-[2px] leading-[1.02] mt-1">
              Siswa RPL.
            </span>
          </h1>
        </div>

        <div class="lg:col-span-5 flex flex-col items-center lg:items-start gap-6">
          <p class="text-[15px] sm:text-[15.5px] leading-[1.62] text-swiss-body max-w-[46ch] mx-auto lg:mx-0">
            Arsip proyek digital yang dibangun siswa jurusan Rekayasa Perangkat Lunak SMKS Antartika 1 Sidoarjo — mulai dari aplikasi web, mobile, hingga sistem IoT.
          </p>

          <!-- Live Programmatic Archive Metrics (zero static vanity numbers) -->
          <dl class="pt-5 border-t border-swiss-hairline w-full max-w-md lg:max-w-none mx-auto lg:mx-0 grid grid-cols-3 text-center lg:text-left">
            <div class="px-2 sm:px-4 lg:pl-0 lg:pr-5">
              <dt class="font-sans text-xs font-medium text-swiss-muted">Total Rilis</dt>
              <dd class="mt-1 font-display font-black text-[22px] sm:text-[26px] tracking-[-0.03em] text-swiss-ink tabular-nums leading-none">
                {{ pad(totalProjects) }}
              </dd>
            </div>
            <div class="border-l border-swiss-hairline px-2 sm:px-4 lg:px-5">
              <dt class="font-sans text-xs font-medium text-swiss-muted">Kategori</dt>
              <dd class="mt-1 font-display font-black text-[22px] sm:text-[26px] tracking-[-0.03em] text-swiss-ink tabular-nums leading-none">
                {{ pad(totalCategories) }}
              </dd>
            </div>
            <div class="border-l border-swiss-hairline px-2 sm:px-4 lg:pl-5 lg:pr-0">
              <dt class="font-sans text-xs font-medium text-swiss-muted">Open Collab</dt>
              <dd class="mt-1 font-display font-black text-[22px] sm:text-[26px] tracking-[-0.03em] text-swiss-teal tabular-nums leading-none">
                {{ pad(openCollabCount) }}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </header>
</template>
