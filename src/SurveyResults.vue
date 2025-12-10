<script setup lang="ts">
import { watch } from 'vue'
import { useSurveyResults } from './hooks/useSurveyResults'

const { code } = defineProps<{
  code: string | null
}>()

const { results, fetchResults, loading } = useSurveyResults()

watch(
  () => code,
  (newCode) => {
    if (newCode) {
      fetchResults(newCode)
    }
  },
  { immediate: true },
)
</script>

<template>
  <div v-if="loading">Loading results...</div>
  <div v-else>
    <div v-if="results.length === 0">No results available.</div>
    <ul v-else>
      <li v-for="(result, index) in results" :key="index">
        <strong>{{ result.label }}:</strong>
        {{
          typeof result.result === 'object'
            ? Object.entries(result.result)
                .map(([key, value]) => `${key}: ${value}`)
                .join(', ')
            : result.result
        }}
      </li>
    </ul>
  </div>
</template>
