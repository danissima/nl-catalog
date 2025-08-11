<script setup>
import { api } from '@/api';
import AppContainer from '@/components/AppContainer.vue';
import AppLoader from '@/components/AppLoader.vue';
import CategoryCard from '@/components/CategoryCard.vue';
import axios from 'axios';
import { inject, ref, watch } from 'vue';

const categories = ref(null)
const isLoading = ref(false)

const cityId = inject('cityId')

watch(cityId, fetchCategories, { immediate: true })

function fetchCategories() {
  isLoading.value = true

  axios
    .get(api.menutags, {
      params: {
        city_id: cityId.value,
      }
    })
    .then(response => {
      categories.value = response?.data?.tags
    })
    .finally(() => isLoading.value = false)
}

</script>

<template>
  <main class="home-page">
    <AppContainer>
      <h1>Категории товаров</h1>
      <AppLoader :is-loading="isLoading">
        <div v-if="categories?.length" class="home-page__categories">
          <CategoryCard v-for="category in categories" :key="category.id" :data="category" />
        </div>
        <p v-else>В этом городе пока нет продукции</p>
      </AppLoader>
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
