<script setup>
import { computed, provide, readonly, ref, watch } from 'vue';
import TheHeader from './components/TheHeader.vue';
import axios from 'axios';
import { api } from './api';
import router from './router';

const DEFAULT_CITY = { id: 1, city: 'Новосибирск' }
const localStorageCity = localStorage.getItem('currentCity')

const currentCity = ref(localStorageCity ? JSON.parse(localStorageCity) : DEFAULT_CITY)

const currentCityId = computed(() => currentCity.value.id)

provide('cityId', readonly(currentCityId))

axios
  .get(api.city, {
    params: {
      id: currentCity.value.id,
    }
  })
  .then(response => {
    currentCity.value = response.data.data
  })

watch(currentCityId, () => {
  if (router.currentRoute.value.path !== '/') {
    router.push('/')
  }
})
</script>

<template>
  <TheHeader v-model:city="currentCity" />
  <RouterView />
</template>

<style scoped></style>
