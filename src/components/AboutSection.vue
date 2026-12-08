<script setup>
const stages = [
  {
    step: '01',
    code: 'Learn',
    title: 'Kuasai Fondasi',
    description:
      'Mempelajari teknologi standar industri lewat guidebook resmi — dari web modern, mobile, basis data, hingga mikrokontroler.',
  },
  {
    step: '02',
    code: 'Build',
    title: 'Bangun Produk',
    description:
      'Mengubah tugas praktikum menjadi aplikasi nyata yang memecahkan kebutuhan sekolah, kelas, dan lingkungan sekitar.',
  },
  {
    step: '03',
    code: 'Improve',
    title: 'Refaktor & Uji',
    description:
      'Membiasakan struktur kode bersih, pengujian fungsi, dan perbaikan berkelanjutan agar aplikasi layak dipakai jangka panjang.',
  },
  {
    step: '04',
    code: 'Collaborate',
    title: 'Lintas Angkatan',
    description:
      'Senior mendampingi adik tingkat lewat review kode dan alur kerja Git yang tertib di repositori terbuka sekolah.',
  },
  {
    step: '05',
    code: 'Showcase',
    title: 'Publikasi Karya',
    description:
      'Mendokumentasikan arsitektur, demo, dan repositori sebagai portofolio terverifikasi bagi mitra industri dan dunia kerja.',
  },
]
</script>

<template>
  <section id="tentang" class="bg-swiss-ground py-20 sm:py-24 lg:py-28 scroll-mt-20">
    <div class="swiss-container">
      <!-- Top Editorial Header Split -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 lg:pb-14">
        <div class="lg:col-span-6">
          <h2 class="font-display font-extrabold text-[clamp(1.9rem,3.6vw,3rem)] tracking-[-0.03em] leading-[1.04] text-swiss-ink text-balance">
            Alur Kerja Dari Lab Hingga Rilis.
          </h2>
        </div>

        <div class="lg:col-span-6">
          <p class="text-[15.5px] sm:text-base leading-[1.65] text-swiss-body max-w-[54ch]">
            SmartOneDev menjembatani kurikulum Rekayasa Perangkat Lunak SMKS Antartika 1 Sidoarjo dengan budaya rekayasa perangkat lunak modern — setiap tahapan punya keluaran nyata yang dapat ditinjau.
          </p>
        </div>
      </div>

      <!-- Asymmetric 12-Col Swiss Editorial Ledger (zero equal boxes, zero eyebrows above H3) -->
      <ol class="border-t-2 border-b border-swiss-ink divide-y divide-swiss-hairline">
        <li
          v-for="stage in stages"
          :key="stage.step"
          class="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline hover:bg-swiss-paper transition-colors px-2 -mx-2 relative group"
        >
          <span
            class="absolute inset-x-0 top-0 h-[2px] bg-swiss-crimson scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 pointer-events-none"
            aria-hidden="true"
          ></span>

          <!-- Col 1-2: Tabular Index -->
          <div class="md:col-span-2 flex items-baseline gap-3">
            <span class="font-mono text-lg sm:text-xl font-bold text-swiss-crimson tabular-nums">
              {{ stage.step }}
            </span>
          </div>

          <!-- Col 3-6: Stage Title Leads (English Stage Verb Inline After Title) -->
          <div class="md:col-span-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h3 class="font-display font-bold text-[19px] sm:text-[21px] tracking-[-0.015em] text-swiss-ink">
              {{ stage.title }}
            </h3>
            <span class="font-mono text-xs font-medium uppercase tracking-[0.06em] text-swiss-muted">
              / {{ stage.code }}
            </span>
          </div>

          <!-- Col 7-12: Description -->
          <p class="md:col-span-6 text-[14.5px] sm:text-[15px] leading-[1.62] text-swiss-body max-w-[56ch]">
            {{ stage.description }}
          </p>
        </li>
      </ol>
    </div>
  </section>
</template>
