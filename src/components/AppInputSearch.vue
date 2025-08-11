<script setup>
import { ref } from 'vue';
import IconX from './Icons/IconX.vue';

defineProps({
  placeholder: {
    type: String,
    required: true
  }
})

const inputValue = ref('')
</script>

<template>
  <div class="input-search">
    <div class="input-search__field">
      <input v-model="inputValue" type="search" :placeholder="placeholder">
      <button class="input-search__clear" type="button" @click="inputValue = ''">
        <IconX width="12" height="12" />
      </button>
    </div>
    <ul class="input-search__dropdown">
      <li class="input-search__result">
        <button type="button">Россия, Краснодарский край, Новороссийск</button>
      </li>
      <li class="input-search__result">
        <button type="button">Россия, Краснодарский край, Новороссийск</button>
      </li>
      <li class="input-search__result">
        <button type="button">Россия, Краснодарский край, Новороссийск</button>
      </li>
    </ul>
  </div>
</template>

<style>
.input-search {
  position: relative;
  width: 100%;
  max-width: 540px;
}

.input-search__field {
  position: relative;
}

.input-search__field input {
  width: 100%;
  max-width: 540px;
  border: 1px solid #97979780;
  border-radius: 5px;
  padding: 12px 40px 12px 12px;
  transition: border-color var(--transition);
  background-color: var(--color-white);
  font-size: 18px;
  line-height: 24px;
}

.input-search__field input:focus {
  border-color: var(--color-dark);
}

.input-search__clear {
  position: absolute;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  display: flex;
  padding: 18px 20px 18px 8px;
  opacity: 0;
  visibility: hidden;
  transition: color var(--transition), transform var(--transition), opacity var(--transition), visibility var(--transition);
  color: var(--color-gray);
}

.input-search__clear:hover {
  color: var(--color-dark);
}

.input-search__clear:active {
  transform: translateY(-50%) scale(1.1);
}

.input-search__field input:not(:placeholder-shown)~.input-search__clear {
  opacity: 1;
  visibility: visible;
}

.input-search__dropdown {
  display: none;
  position: absolute;
  top: calc(100% - 5px);
  left: 0;
  width: 100%;
  padding-block: 4px;
  background-color: var(--color-white);
  border: 1px solid var(--color-dark);
  border-top: none;
  border-bottom-left-radius: 5px;
  border-bottom-right-radius: 5px;
}

.input-search__dropdown::before {
  content: '';
  display: block;
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  height: 1px;
  width: calc(100% - 24px);
  background-color: #9797974D;
}

.input-search__result button {
  display: block;
  width: 100%;
  padding: 4px 12px;
  font-size: 18px;
  font-weight: 400;
  line-height: 24px;
  text-align: left;
  color: var(--color-gray);
  transition: color var(--transition), padding var(--transition);
}

.input-search__result button:hover {
  color: var(--color-dark);
}

.input-search__result button:active {
  padding-left: 18px;
}
</style>
