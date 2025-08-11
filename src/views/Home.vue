<script setup>
import { api } from '@/api';
import AppContainer from '@/components/AppContainer.vue';
import CategoryCard from '@/components/CategoryCard.vue';
import axios from 'axios';
import { inject, ref, watch } from 'vue';

const categories = ref(null)

const cityId = inject('cityId')

watch(cityId, fetchCategories, { immediate: true })

function fetchCategories() {
  axios
    .get(api.menutags, {
      params: {
        city_id: cityId.value,
      }
    })
    .then(response => {
      categories.value = response?.data?.tags
    })
}

</script>

<template>
  <main class="home-page">
    <AppContainer>
      <h1>Категории товаров</h1>
      <div v-if="categories?.length" class="home-page__categories">
        <CategoryCard v-for="category in categories" :key="category.id" :data="category" />
      </div>
    </AppContainer>
  </main>
</template>

<style>
.home-page__categories {
  --categories-columns: 4;
  display: grid;
  grid-template-columns: repeat(var(--categories-columns), 1fr);
  grid-auto-rows: 152px;
  gap: 22px;
}

@media (max-width: 1023px) {
  .home-page__categories {
    --categories-columns: 3;
  }
}

@media (max-width: 767px) {
  .home-page__categories {
    --categories-columns: 2;
  }
}

@media (max-width: 540px) {
  .home-page__categories {
    --categories-columns: 1;
  }
}
</style>
