import apiClient from '@/client'
import type { SurveyResult } from '@/types/SurveyResult'
import { ref } from 'vue'

export function useSurveyResults() {
  const results = ref<Array<SurveyResult>>([])
  const loading = ref(false)

  const fetchResults = async (code: string) => {
    loading.value = true

    try {
      const response = await apiClient.get<Array<SurveyResult>>(`/${code}.json`)

      results.value = response.data
    } catch (error) {
      console.error('Error fetching surveys:', error)
    }

    loading.value = false
  }

  return {
    results,
    fetchResults,
    loading,
  }
}
