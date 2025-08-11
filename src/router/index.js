import CategorySingle from '@/views/CategorySingle.vue'
import Home from '@/views/Home.vue'
import NotFoundPage from '@/views/404.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: NotFoundPage
    },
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
