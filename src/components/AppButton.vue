<script setup>
import { computed } from 'vue';

const props = defineProps({
  isFullWidth: {
    type: Boolean,
    required: false,
    default: false
  },
})

const classes = computed(() => {
  return {
    'button': true,
    'button_full': !!props.isFullWidth,
  }
})
</script>

<template>
  <button :class="classes" type="button">
    <slot />
  </button>
</template>

<style>
.button {
  position: relative;
  box-shadow: 0 5px 18px 0 var(--color-primary-darker);
  border-radius: 48px;
  padding: 8px 24px;
  background-image: linear-gradient(270deg, var(--color-primary) 0%, var(--color-primary-darker) 100%);
  font-size: 18px;
  line-height: 24px;
  font-weight: 600;
  color: var(--color-white);
  transition: background var(--transition), color var(--transition), transform var(--transition);
  z-index: 1;
}

.button:disabled {
  background-color: transparent;
  background-image: none;
  color: #27272780;
  box-shadow: inset 0 0 0 2px #9797974D;
}

.button:not(:disabled)::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
  background-image: linear-gradient(90deg, var(--color-primary) 0%, var(--color-primary-darker) 100%);
  opacity: 0;
  transition: opacity var(--transition);
  border-radius: inherit;
  z-index: -1;
}

.button:not(:disabled):hover::before {
  opacity: 1;
}

.button:not(:disabled):active {
  transform: scale(1.05);
}

.button_full {
  width: 100%;
}
</style>