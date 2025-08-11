<script setup>
import AppContainer from '@/components/AppContainer.vue';

</script>

<template>
  <main class="not-found">
    <AppContainer>
      <h1>Страница не найдена</h1>
      <p>
        <RouterLink class="link" to="/">Вернуться домой</RouterLink>
      </p>
    </AppContainer>
  </main>
</template>

<style>
.not-found a {
  font-size: 20px;
}
</style>
