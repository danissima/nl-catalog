<script setup>
import { computed } from 'vue';
import AppButton from './AppButton.vue';

const props = defineProps({
  data: Object
})

const isInStock = computed(() => props.data.allowed && props.data.available)
</script>

<template>
  <div class="product-card">
    <div class="product-card__image">
      <img :src="data.main_image_thumb_300" :alt="data.present_name">
    </div>
    <div class="product-card__content">
      <div class="product-card__category">{{ data.category.name }}</div>
      <div class="product-card__name">{{ data.present_name }}</div>
      <div v-if="data.comment_name" class="product-card__comment">{{ data.comment_name }}</div>
      <div class="product-card__price">{{ data.price }} ₽</div>
      <AppButton is-full-width :disabled="!isInStock">
        {{ isInStock ? 'В корзину' : 'Нет в наличии' }}
      </AppButton>
    </div>
  </div>
</template>

<style>
.product-card {
  flex-direction: column;
  display: flex;
  border-radius: 5px;
  background-color: var(--color-white);
  box-shadow: 0px 2px 10px 0px #97979733;
  overflow: hidden;
}

.product-card__image {
  margin-bottom: 6px;
}

.product-card__image img {
  display: block;
  width: 100%;
}

.product-card__content {
  flex-direction: column;
  flex: 1;
  display: flex;
  padding: 0 24px 24px;
  text-align: center;
}

.product-card__category {
  margin-bottom: 4px;
  font-size: 14px;
  color: var(--color-gray);
}

.product-card__name {
  margin-bottom: 10px;
  font-size: 20px;
  line-height: 24px;
  font-weight: 600;
}

.product-card__comment {
  line-height: 20px;
  margin-bottom: 14px;
}

.product-card__price {
  margin-top: auto;
  margin-bottom: 16px;
  font-size: 26px;
  line-height: 24px;
  font-weight: 600;
}
</style>
