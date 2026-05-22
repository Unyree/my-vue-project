import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import OptionsPage from '../views/OptionsPage.vue'
import CompositionPage from '../views/CompositionPage.vue'

const routes = [
  { path: '/', component: HomePage },
  { path: '/options', component: OptionsPage },
  { path: '/composition', component: CompositionPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router