import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ProjectService } from '../services/project.service.js'

export const useProjectStore = defineStore('projectShowcase', () => {
  const projects = ref([])
  const isLoading = ref(false)
  const error = ref(null)
  let inFlightRequest = null

  const fetchProjects = async () => {
    if (inFlightRequest) return inFlightRequest

    isLoading.value = true
    error.value = null
    inFlightRequest = ProjectService.getProjects()
      .then((data) => {
        projects.value = data
        return data
      })
      .catch(() => {
        error.value = 'Gagal memuat galeri karya'
      })
      .finally(() => {
        isLoading.value = false
        inFlightRequest = null
      })

    return inFlightRequest
  }

  return {
    projects,
    isLoading,
    error,
    fetchProjects,
  }
})
