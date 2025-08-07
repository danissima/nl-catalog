import CategorySingle from '@/views/CategorySingle.vue'
import Home from '@/views/Home.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Home
    },
    {
      path: '/category/:categorySlug',
      component: CategorySingle
    },
    {
      path: '/category/:categorySlug/:subcategorySlug',
      component: CategorySingle
    },
  ],
})

export default router
