<script setup>
defineProps({
  data: Object
})
</script>

<template>
  <RouterLink :to="`/category/${data.slug}`" class="category-card" :style="{
    '--card-image': `url(${data.image})`,
    '--card-text-color': data.text_color,
  }">
    <div class="category-card__title">
      {{ data.name }}
    </div>
  </RouterLink>
</template>

<style>
.category-card {
  display: block;
  border-radius: 5px;
  padding: 20px;
  background-image: var(--card-image);
  background-size: cover;
  background-position: bottom right;
  transition: transform var(--transition);
}

.category-card:hover {
  transform: rotate(3deg);
}

.category-card:active {
  transform: rotate(3deg) scale(1.05);
}

.category-card__title {
  font-size: 24px;
  line-height: 28px;
  font-weight: 600;
  color: var(--card-text-color, var(--color-white));
}
</style>
