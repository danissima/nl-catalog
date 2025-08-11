<script setup>
import AppButton from '../AppButton.vue';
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
    <div class="popup-city">
      <div class="popup-city__title">Выбор населённого пункта:</div>
      <div class="popup-city__content">
        <AppButton disabled>Подтвердить</AppButton>
      </div>
    </div>
  </AppPopup>
</template>

<style>
</style>
