import { createRouter, createWebHistory } from 'vue-router'

const HomeFeed = () => import('../views/HomeFeed.vue')

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeFeed,
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router



