<script setup>
import { RouterLink } from 'vue-router';

defineProps({
  items: {
    type: Array,
    required: true,
  },
  categorySlug: {
    type: String,
    requried: true,
  }
})
</script>

<template>
  <div class="subcategories-sidebar">
    <RouterLink :to="`/category/${categorySlug}`" class="subcategories-sidebar__link"
      active-class="subcategories-sidebar__link_active">
      Все продукты
    </RouterLink>
    <RouterLink :to="`/category/${categorySlug}/${link.slug}`" v-for="link in items" :key="link.id"
      class="subcategories-sidebar__link" active-class="subcategories-sidebar__link_active">
      {{ link.name }}
    </RouterLink>
  </div>
</template>

<style>
.subcategories-sidebar {
  flex-direction: column;
  display: flex;
}

.subcategories-sidebar__link {
  display: block;
  padding: 8px 12px;
  line-height: 24px;
  transition: background-color var(--transition), color var(--transition);
  border-top: 1px solid var(--color-secondary);
}

.subcategories-sidebar__link:last-child {
  border-bottom: 1px solid var(--color-secondary);
}

.subcategories-sidebar__link:hover,
.subcategories-sidebar__link_active {
  background-color: var(--color-secondary);
}
</style>
