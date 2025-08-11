<script setup>
import { api } from '@/api';
import AppContainer from '@/components/AppContainer.vue';
import IconArrowLeftCircle from '@/components/Icons/IconArrowLeftCircle.vue';
import ProductCard from '@/components/ProductCard.vue';
import SubcategoriesSidebar from '@/components/SubcategoriesSidebar.vue';
import router from '@/router';
import axios from 'axios';
import { computed, ref, watch, inject } from 'vue';

const cityId = inject('cityId')

const categorySlug = computed(() => router.currentRoute.value.params.categorySlug)
const subcategorySlug = computed(() => router.currentRoute.value.params.subcategorySlug)

const category = ref(null)
const products = ref(null)

fetchCategoryData()

watch(subcategorySlug, fetchCategoryProducts, { immediate: true })

const isSubcategoriesShown = computed(() => category.value?.children?.length >= 2)

function fetchCategoryData() {
  axios
    .get(api.menutags, {
      params: {
        city_id: cityId.value,
      }
    })
    .then(response => {
      category.value = response?.data?.tags?.find(tag => tag.slug === categorySlug.value)
    })
}

function fetchCategoryProducts() {
  axios
    .get(`${api.menutags}/${categorySlug.value}`, {
      params: {
        city_id: cityId.value,
      }
    })
    .then(response => {
      let productsResult = response?.data?.products
      if (subcategorySlug.value) {
        productsResult = productsResult.filter(product => product.tags.some(tag => tag.slug === subcategorySlug.value))
      }

      products.value = productsResult
    })
}
</script>

<template>
  <main v-if="category && products?.length" class="category-page">
    <AppContainer>
      <h1 class="category-page__title">
        <RouterLink to="/" class="category-page__back">
          <IconArrowLeftCircle width="30" height="30" />
        </RouterLink>
        <span>{{ category.name }}</span>
      </h1>
      <div class="category-page__content" :class="{ 'category-page__content_no-sidebar': !isSubcategoriesShown }">
        <SubcategoriesSidebar v-if="isSubcategoriesShown" :items="category.children" :category-slug="categorySlug" />
        <div class="category-page__products">
          <ProductCard v-for="product in products" :key="product.id" :data="product" />
        </div>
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
  display: flex;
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

.category-page__content:not(.category-page__content_no-sidebar) {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 34px;
}

.category-page__products {
  --products-columns: 3;
  display: grid;
  grid-template-columns: repeat(var(--products-columns), 1fr);
  gap: 24px;
}

.category-page__content_no-sidebar .category-page__products {
  --products-columns: 4;
}


@media (max-width: 1023px) {
  .category-page__content:not(.category-page__content_no-sidebar) {
    grid-template-columns: 1fr 2fr;
    gap: 24px;
  }

  .category-page__products {
    --products-columns: 2;
  }

  .category-page__content_no-sidebar .category-page__products {
    --products-columns: 3;
  }
}

@media (max-width: 767px) {
  .category-page__content:not(.category-page__content_no-sidebar) {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .category-page__content_no-sidebar .category-page__products {
    --products-columns: 2;
  }
}

@media (max-width: 540px) {

  .category-page__products,
  .category-page__content_no-sidebar .category-page__products {
    --products-columns: 1;
  }
}
</style>
