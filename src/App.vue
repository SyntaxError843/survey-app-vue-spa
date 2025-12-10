<script setup lang="ts">
import { onMounted } from 'vue'
import { useSurveys } from './hooks/useSurveys'

const { fetchSurveys, surveys, loading } = useSurveys()

onMounted(() => {
  fetchSurveys()
})
</script>

<template>
  <div>
    <h1>Survey List</h1>
    <div v-if="loading">Loading surveys...</div>
    <ul v-else>
      <li v-for="survey in surveys" :key="survey.code">
        {{ survey.name }} (Code: {{ survey.code }})
      </li>
    </ul>
  </div>
</template>

<style scoped></style>
