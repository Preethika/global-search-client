import { createRouter, createWebHistory } from 'vue-router'
import SearchView from '../presentation/views/SearchView.vue'
import ArticleView from '../presentation/views/ArticleView.vue'

const routes = [
  {
    path: '/',
    name: 'Search',
    component: SearchView
  },
  {
    path: '/articles/:id',
    name: 'Article',
    component: ArticleView
  }
] 

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
