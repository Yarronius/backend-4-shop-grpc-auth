import { createStore } from 'vuex'
import products from './modules/products.js'
import suppliers from './modules/suppliers.js'
import clients from './modules/clients.js'
import notifications from './modules/notifications.js'
import images from './modules/images.js'
import auth from './modules/auth.js'
export default createStore({
  modules: {
    products,
    suppliers,
    clients,
    notifications,
    images,
    auth
  },
  
  state() {
    return {
    }
  },
  
  mutations: {
  },
  
  actions: {
  }
})
