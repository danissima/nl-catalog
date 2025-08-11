<script setup>
import AppButton from '../AppButton.vue';
import AppInputSearch from '../AppInputSearch.vue';
import AppPopup from '../AppPopup.vue';

const props = defineProps({
  isOpened: {
    type: Boolean,
    required: true
  },
})

const emit = defineEmits(['close'])
</script>

<template>
  <AppPopup :is-opened="isOpened" @close="emit('close')">
    <form class="popup-city">
      <div class="popup-city__title">Выбор населённого пункта:</div>
      <div class="popup-city__content">
        <AppInputSearch class="popup-city__search" placeholder="Например, Санкт-петербург" />
        <AppButton class="popup-city__confirm" disabled type="submit">Подтвердить</AppButton>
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
