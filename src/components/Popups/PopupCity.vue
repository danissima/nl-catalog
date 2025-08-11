<script setup>
import { computed, ref, watch } from 'vue';
import AppButton from '../AppButton.vue';
import AppInputSearch from '../AppInputSearch.vue';
import AppPopup from '../AppPopup.vue';
import useDebounceFn from '@/composables/useDebounceFn';
import axios from 'axios';
import { api } from '@/api';

const props = defineProps({
  isOpened: {
    type: Boolean,
    required: true
  },
})

const emit = defineEmits(['close', 'city-change'])

const MIN_LENGTH_TO_SEARCH = 3

const searchValue = ref('')
const isLoading = ref(false)
const locations = ref([])
const selectedLocationId = ref(null)
const selectedLocation = ref(null)

const locationsItems = computed(() => {
  return locations.value.map((loc) => ({
    label: loc.label,
    value: loc.id,
  }))
})

const debouncedSearchHandler = useDebounceFn(handleSearchValueUpdate, 250)

watch(searchValue, debouncedSearchHandler)

watch(selectedLocationId, (newId) => {
  if (!newId) {
    return
  }

  selectedLocation.value = locations.value.find(loc => loc.id === newId)
})

function handleSearchValueUpdate() {
  if (searchValue.value.trim().length < MIN_LENGTH_TO_SEARCH) {
    locations.value = []
    return
  }

  isLoading.value = true

  axios
    .get(api.city, {
      params: {
        term: searchValue.value,
        country: 'ru',
      },
    })
    .then(response => {
      locations.value = response.data.data
    })
    .finally(() => {
      isLoading.value = false
    })
}

function handleSubmit() {
  emit('city-change', selectedLocation.value)
  searchValue.value = ''
  selectedLocationId.value = ''
  selectedLocation.value = null
  locations.value = []
  emit('close')
}
</script>

<template>
  <AppPopup :is-opened="isOpened" @close="emit('close')">
    <form class="popup-city" @submit.prevent="handleSubmit">
      <div class="popup-city__title">Выбор населённого пункта:</div>
      <div class="popup-city__content">
        <AppInputSearch v-model:input-value="searchValue" v-model:selected-item="selectedLocationId"
          :items="locationsItems" :is-loading="isLoading" class="popup-city__search"
          placeholder="Например, Санкт-петербург" :min-length-to-search="MIN_LENGTH_TO_SEARCH" />
        <AppButton class="popup-city__confirm" :disabled="!selectedLocationId" type="submit">Подтвердить</AppButton>
      </div>
    </form>
  </AppPopup>
</template>

<style>
.popup-city__title {
  margin-bottom: 12px;
  font-size: 20px;
  line-height: 24px;
  font-weight: 600;
}

.popup-city__content {
  display: flex;
  gap: 18px;
}

.popup-city__search {
  width: 540px;
  max-width: 100%;
}

.popup-city__confirm {
  font-size: 16px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1.75px;
}

@media (max-width: 540px) {
  .popup-city__content {
    flex-direction: column;
  }
}
</style>
