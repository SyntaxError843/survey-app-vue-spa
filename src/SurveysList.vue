<script setup lang="ts">
import type { Survey } from './types/Survey'

const { data, loading } = defineProps<{
  data: Array<Survey>
  loading?: boolean
}>()

const $emit = defineEmits<{
  (e: 'view-survery', surveyCode: string): void
}>()

const handleClick = (surveyCode: string) => {
  $emit('view-survery', surveyCode)
}
</script>

<template>
  <table class="table" v-if="!loading">
    <thead>
      <tr>
        <th scope="col">Code</th>
        <th scope="col">Name</th>
        <th scope="col">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="survey in data" :key="survey.code">
        <td>{{ survey.code }}</td>
        <td>{{ survey.name }}</td>
        <td>
          <button
            class="btn btn-primary btn-sm"
            @click="handleClick(survey.code)"
            data-toggle="modal"
            data-target="#viewSurveyModal"
          >
            View
          </button>
        </td>
      </tr>
      <tr v-if="data.length === 0">
        <td colspan="3">No surveys available.</td>
      </tr>
    </tbody>
  </table>
  <div v-else>Loading surveys...</div>
</template>
