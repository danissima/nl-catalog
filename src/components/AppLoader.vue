<script setup>
const props = defineProps({
  isLoading: {
    type: Boolean,
    required: true
  }
})
</script>

<template>
  <div class="loader" :class="{ loader_loading: isLoading }">
    <div v-if="isLoading" class="loader__circle">
      <span />
    </div>
    <slot v-else />
  </div>
</template>

<style>
.loader_loading {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

.loader__circle {
  --loader-color: var(--color-primary-darker);
  --loader-stroke: 6px;
  --loader-size: 50px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;

}

.loader__circle>span {
  display: inline-block;
  width: var(--loader-size);
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(farthest-side, var(--loader-color) 94%, rgba(0, 0, 0, 0)) top/var(--loader-stroke) var(--loader-stroke) no-repeat,
    conic-gradient(rgba(0, 0, 0, 0) 30%, var(--loader-color));
  -webkit-mask: radial-gradient(farthest-side, rgba(0, 0, 0, 0) calc(100% - var(--loader-stroke)), #000 0);
  mask: radial-gradient(farthest-side, rgba(0, 0, 0, 0) calc(100% - var(--loader-stroke)), #000 0);
  -webkit-animation: loader 1s infinite linear;
  animation: loader 1s infinite linear;
}

@-webkit-keyframes loader {
  100% {
    rotate: 1turn;
  }
}

@keyframes loader {
  100% {
    rotate: 1turn;
  }
}
</style>