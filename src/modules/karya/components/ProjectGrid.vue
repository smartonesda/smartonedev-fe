<script setup>
import ProjectCard from './ProjectCard.vue'
import SkeletonCard from '@/components/SkeletonCard.vue'
import EmptyState from './EmptyState.vue'

defineProps({
  projects: {
    type: Array,
    required: true,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  hasActiveFilter: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['reset'])
</script>

<template>
  <div class="relative">
    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <SkeletonCard v-for="n in 6" :key="'skeleton-' + n" />
    </div>

    <div v-else-if="projects.length === 0">
      <EmptyState :has-active-filter="hasActiveFilter" @reset="$emit('reset')" />
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ProjectCard
        v-for="(project, index) in projects"
        :key="project.slug || project.id"
        :project="project"
        :index="index"
      />
    </div>
  </div>
</template>
