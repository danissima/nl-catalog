<script setup>
import { api } from '@/api';
import AppContainer from '@/components/AppContainer.vue';
import IconArrowLeftCircle from '@/components/Icons/IconArrowLeftCircle.vue';
import SubcategoriesSidebar from '@/components/SubcategoriesSidebar.vue';
import router from '@/router';
import axios from 'axios';
import { computed, ref } from 'vue';

const slug = computed(() => router.currentRoute.value.params.slug)

const category = ref(null)
const products = ref(null)

fetchCategoryData()
fetchCategoryProducts()

const isSubcategoriesShown = computed(() => category.value?.children?.length >= 2)

function fetchCategoryData() {
  axios
    .get(api.menutags, {
      params: {
        city_id: 1,
      }
    })
    .then(response => {
      category.value = response?.data?.tags?.find(tag => tag.slug === slug.value)
    })
}

function fetchCategoryProducts() {
  axios
    .get(`${api.menutags}/${slug.value}`, {
      params: {
        city_id: 1,
      }
    })
    .then(response => {
      products.value = response?.data?.products
    })
}
</script>

<template>
  <main v-if="category && products?.length" class="category-page">
    <AppContainer>
      <h1 class="category-page__title">
        <button class="category-page__back" type="button" @click="$router.back()">
          <IconArrowLeftCircle width="30" height="30" />
        </button>
        <span>{{ category.name }}</span>
      </h1>
      <div class="category-page__content">
        <SubcategoriesSidebar v-if="isSubcategoriesShown" :items="category.children" />
      </div>
    </AppContainer>
  </main>
</template>

<style>
.category-page__title {
  align-items: center;
  gap: 10px;
  display: flex;
}

.category-page__back {
  padding: 10px;
  margin: -10px;
  transition: color var(--transition);
}

.category-page__back:hover {
  color: var(--color-primary);
}

.category-page__back:active {
  color: var(--color-primary-darker);
}
</style>
