<script setup>
import { ref } from 'vue';
import AppContainer from './AppContainer.vue';
import IconPlacemark from './Icons/IconPlacemark.vue';
import PopupCity from './Popups/PopupCity.vue';

const currentCity = defineModel('city', {
  required: true,
})

const isPopupOpened = ref(false)

function updateCity(newCity) {
  currentCity.value = newCity
  localStorage.setItem('currentCity', JSON.stringify({ id: newCity.id, city: newCity.city }))
}
</script>

<template>
  <header class="header">
    <AppContainer>
      <div class="header__content">
        <button class="header__city" type="button" @click="isPopupOpened = true">
          <IconPlacemark width="11" height="16" />
          {{ currentCity.city }}
        </button>
      </div>
    </AppContainer>
    <PopupCity :is-opened="isPopupOpened" @close="isPopupOpened = false" @city-change="updateCity" />
  </header>
</template>

<style>
.header {
  background-color: var(--color-white);
  box-shadow: 0px 2px 4px 0px #2727271A;
}

.header__content {
  display: flex;
  align-items: center;
}

.header__city {
  align-items: center;
  gap: 8px;
  padding: 24px 20px;
  margin-inline: -20px;
  transition: color var(--transition);
  font-size: 15px;
  line-height: 24px;
  font-weight: 600;
}

.header__city:hover,
.header__city:hover svg {
  color: var(--color-primary);
}

.header__city:active,
.header__city:active svg {
  color: var(--color-primary-darker);
}

.header__city svg {
  color: var(--color-gray);
  transition: color var(--transition);
}
</style>
