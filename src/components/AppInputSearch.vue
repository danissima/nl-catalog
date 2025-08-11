<script setup>
import { ref } from 'vue';
import IconX from './Icons/IconX.vue';

defineProps({
  placeholder: {
    type: String,
    required: true
  },
  items: {
    type: Array,
    required: true
  },
  isLoading: {
    type: Boolean,
    required: true,
  },
  minLengthToSearch: {
    type: Number,
    required: false,
    default: 3,
  },
})

const inputValue = defineModel('input-value')
const selectedItem = defineModel('selected-item')

const isInputFocused = ref(false)

const isDropdownVisible = ref(false)

function updateSelectedItem(newItem) {
  selectedItem.value = newItem.value
  inputValue.value = newItem.label
  isDropdownVisible.value = false
  isInputFocused.value = false
}

function handleClickOutside() {
  isDropdownVisible.value = false
  isInputFocused.value = false
}
</script>

<template>
  <div v-click-outside="() => handleClickOutside()" class="input-search">
    <div class="input-search__field" :class="{ 'input-search__field_focused': isInputFocused }">
      <input v-model="inputValue" type="search" :placeholder="placeholder" @focus="isDropdownVisible = true">
      <button class="input-search__clear" type="button" @click="inputValue = ''">
        <IconX width="12" height="12" />
      </button>
    </div>
    <ul v-show="inputValue.length >= minLengthToSearch && isDropdownVisible" class="input-search__dropdown"
      @mousedown="isInputFocused = true">
      <li v-if="isLoading" class="input-search__result input-search__result_text">
        Загрузка...
      </li>
      <li v-else-if="!items.length" class="input-search__result input-search__result_text">
        Нет совпадений
      </li>
      <template v-else-if="!isLoading && items.length">
        <li v-for="item in items" :key="item.value" class="input-search__result"
          :class="{ 'input-search__result_active': selectedItem && item.value === selectedItem }">
          <button type="button" @click="updateSelectedItem(item)">{{ item.label }}</button>
        </li>
      </template>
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
  /* transition: border-color var(--transition); */
  background-color: var(--color-white);
  font-size: 18px;
  line-height: 24px;
}

.input-search__field_focused input,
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
  position: absolute;
  top: calc(100% - 5px);
  left: 0;
  z-index: 2;
  width: 100%;
  padding-block: 4px;
  background-color: var(--color-white);
  border: 1px solid var(--color-dark);
  border-top: none;
  border-bottom-left-radius: 5px;
  border-bottom-right-radius: 5px;
  max-height: 200px;
  overflow: auto;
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

.input-search__result button,
.input-search__result_text {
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

.input-search__result button:hover,
.input-search__result_active button {
  color: var(--color-dark);
}

.input-search__result button:active {
  padding-left: 18px;
}
</style>
