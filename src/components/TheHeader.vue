<script setup>
import AppContainer from './AppContainer.vue';
import IconPlacemark from './Icons/IconPlacemark.vue';

</script>

<template>
  <header class="header">
    <AppContainer>
      <div class="header__content">
        <button class="header__city" type="button">
          <IconPlacemark width="11" height="16" />
          Новосибирск
        </button>
      </div>
    </AppContainer>
  </header>
</template>

<style>
.header {
  background-color: var(--color-white);
  box-shadow: 0px 2px 4px 0px #2727271A;
}

.header__content {
  display: flex;
  align-items: center;
}

.header__city {
  align-items: center;
  display: flex;
  gap: 8px;
  font-size: 15px;
  line-height: 24px;
  font-weight: 600;
  padding: 24px;
  transition: color var(--transition);
}

.header__city:hover,
.header__city:hover svg {
  color: var(--color-primary);
}

.header__city:active,
.header__city:active svg {
  color: var(--color-primary-darker);
}

.header__city svg {
  color: var(--color-gray);
  transition: color var(--transition);
}
</style>
