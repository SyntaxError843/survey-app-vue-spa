import apiClient from '@/client'
import type { Survey } from '@/types/Survey'
import { ref } from 'vue'

export function useSurveys() {
  const surveys = ref<Array<Survey>>([])
  const loading = ref(false)

  const fetchSurveys = async () => {
    loading.value = true

    try {
      const response = await apiClient.get<Array<Survey>>('/list.json')

      surveys.value = response.data
    } catch (error) {
      console.error('Error fetching surveys:', error)
    }

    loading.value = false
  }

  return {
    surveys,
    fetchSurveys,
    loading,
  }
}
