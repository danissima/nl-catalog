<script setup>
import router from '@/router';
import { computed } from 'vue';
import { RouterLink } from 'vue-router';

defineProps({
  items: Array
})

const slug = computed(() => router.currentRoute.value.params.slug)
</script>

<template>
  <div class="subcategories-sidebar">
    <RouterLink :to="`/category/${slug}`" class="subcategories-sidebar__link"
      active-class="subcategories-sidebar__link_active">
      Все продукты
    </RouterLink>
    <RouterLink :to="`/`" v-for="link in items" :key="link.id" class="subcategories-sidebar__link"
      active-class="subcategories-sidebar__link_active">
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
