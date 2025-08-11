<script setup>
import { onMounted, onUnmounted, watch } from 'vue'
import IconX from './Icons/IconX.vue'

const props = defineProps({
  isOpened: {
    type: Boolean,
    required: true
  },
})

const emit = defineEmits(['close', 'open'])

watch(() => props.isOpened, (newIsOpened) => {
  if (newIsOpened) {
    emit('open')
    document.body.style.setProperty('overflow', 'hidden')
  }
  else {
    document.body.style.removeProperty('overflow')
  }
})

onMounted(() => {
  document.addEventListener('keyup', handleEscapePress)
})

onUnmounted(() => {
  document.removeEventListener('keyup', handleEscapePress)
})

function handleEscapePress(event) {
  if (event.key === 'Escape') {
    emit('close')
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="popup">
      <div v-if="isOpened" class="popup">
        <div class="popup__overlay" @click="emit('close')" />
        <div class="popup__body">
          <button class="popup__close" type="button" @click="emit('close')">
            <IconX width="16" height="16" />
          </button>
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
.popup {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  transition: opacity var(--transition);
}

.popup__overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #353647cc;
}

.popup__body {
  position: relative;
  max-width: calc(100% - 40px);
  box-shadow: 0px 2px 10px 0px #97979733;
  border-radius: 5px;
  padding: 28px 18px 32px;
  background-color: var(--color-white);
  transition: transform var(--transition);
}

.popup__close {
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  padding: 18px 18px 6px 6px;
  transition: color var(--transition), transform var(--transition);
  color: var(--color-gray);
}

.popup__close:hover {
  color: var(--color-dark);
}

.popup__close:active{
  transform: scale(1.1);
}

.popup-enter-from {
  opacity: 0;
}

.popup-leave-to {
  opacity: 0;
}

.popup-enter-from .popup__body,
.popup-leave-to .popup__body {
  -webkit-transform: translateY(48px);
  transform: translateY(48px);
}
</style>