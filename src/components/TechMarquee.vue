<script setup>
const stackDisciplines = [
  'HTML5 & CSS3',
  'TypeScript',
  'Vue.js 3',
  'Node.js',
  'Laravel',
  'Flutter',
  'PostgreSQL',
  'Git & GitHub',
  'ESP32 & IoT',
]
</script>

<template>
  <!-- Static Ruled Architectural Discipline Index (single precision row on wide desktop, clean wrap below) -->
  <div
    class="bg-swiss-paper border-y border-swiss-ink/20 py-4 sm:py-5"
    aria-label="Disiplin teknis yang dipelajari di RPL SmartOneDev"
  >
    <div class="swiss-container">
      <ul class="flex flex-wrap justify-center xl:flex-nowrap xl:justify-between items-center gap-y-2.5 gap-x-1.5">
        <li
          v-for="(item, index) in stackDisciplines"
          :key="item"
          class="inline-flex items-center shrink-0"
        >
          <span class="font-mono text-[11.5px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-swiss-ink whitespace-nowrap">
            {{ item }}
          </span>
          <span
            v-if="index < stackDisciplines.length - 1"
            class="font-mono text-xs font-bold text-swiss-crimson mx-2.5 xl:mx-3"
            aria-hidden="true"
          >
            /
          </span>
        </li>
      </ul>
    </div>
  </div>
</template>
