<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useSurveys } from './hooks/useSurveys'
import SurveysList from './SurveysList.vue'
import SurveyResults from './SurveyResults.vue'

const { fetchSurveys, surveys, loading } = useSurveys()
const selectedSurveyCode = ref<string | null>(null)

const viewSurvey = (surveyCode: string) => {
  selectedSurveyCode.value = surveyCode
}

onMounted(() => {
  fetchSurveys()
})
</script>

<template>
  <div class="wrapper">
    <h2>Survey Management</h2>
    <SurveysList :data="surveys" :loading @view-survery="viewSurvey" />
    <SurveyResults :code="selectedSurveyCode" />
  </div>
</template>

<style scoped>
.wrapper {
  max-width: 800px;
  margin: 2rem auto;
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 0.5rem;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
}
</style>
