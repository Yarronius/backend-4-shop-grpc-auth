import { createRouter, createWebHistory } from 'vue-router'
const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/products',
    name: 'Products',
    component: () => import('../views/ProductsView.vue')
  },
  {
    path: '/suppliers',
    name: 'Suppliers',
    component: () => import('../views/SuppliersView.vue')
  },
  {
    path: '/clients',
    name: 'Clients',
    component: () => import('../views/ClientsView.vue')
  }
]
const router = createRouter({
  history: createWebHistory(),
  routes
})
export default router
