import { ApiService } from '@/services/ApiService'
async function apiRequest(endpoint, options = {}) {
  return await ApiService.request(endpoint, options)
}
const state = {
  products: [],
  loading: false,
  error: null
}
const getters = {
  allProducts: (state) => state.products,
  productsCount: (state) => state.products.length,
  isLoading: (state) => state.loading,
  hasError: (state) => state.error !== null,
  errorMessage: (state) => state.error
}
const mutations = {
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  SET_ERROR(state, error) {
    state.error = error
  },
  SET_PRODUCTS(state, products) {
    state.products = products
  },
  ADD_PRODUCT(state, product) {
    state.products.push(product)
  },
  UPDATE_PRODUCT(state, updatedProduct) {
    const index = state.products.findIndex(p => p.id === updatedProduct.id)
    if (index !== -1) {
      state.products.splice(index, 1, updatedProduct)
    }
  },
  REMOVE_PRODUCT(state, productId) {
    state.products = state.products.filter(p => p.id !== productId)
  },
  CLEAR_ERROR(state) {
    state.error = null
  }
}
const actions = {
  async fetchProducts({ commit }) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      const response = await apiRequest('/products')
      commit('SET_PRODUCTS', response.products || [])
    } catch (error) {
      commit('SET_ERROR', error.message)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async createProduct({ commit }, productData) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      const newProduct = await apiRequest('/products', {
        method: 'POST',
        body: JSON.stringify(productData)
      })
      commit('ADD_PRODUCT', newProduct)
      return newProduct
    } catch (error) {
      commit('SET_ERROR', error.message)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async fetchProductById({ commit }, productId) {
    commit('CLEAR_ERROR')
    try {
      const product = await apiRequest(`/products/${productId}`)
      return product
    } catch (error) {
      commit('SET_ERROR', error.message)
      throw error
    }
  },
  async decreaseStock({ commit }, { productId, quantity }) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      const updatedProduct = await apiRequest('/products/substock', {
        method: 'PUT',
        body: JSON.stringify({ id: productId, subAmount: quantity })
      })
      commit('UPDATE_PRODUCT', updatedProduct)
      return updatedProduct
    } catch (error) {
      commit('SET_ERROR', error.message)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async updateStock({ commit }, { id, quantity }) {
    return this.dispatch('products/decreaseStock', { productId: id, quantity })
  },
  async deleteProduct({ commit }, productId) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      await apiRequest('/products', {
        method: 'DELETE',
        body: JSON.stringify({ id: productId })
      })
      commit('REMOVE_PRODUCT', productId)
    } catch (error) {
      commit('SET_ERROR', error.message)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  clearError({ commit }) {
    commit('CLEAR_ERROR')
  }
}
export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
