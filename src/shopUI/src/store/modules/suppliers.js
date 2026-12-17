import { ApiService } from '@/services/ApiService'
async function apiRequest(endpoint, options = {}) {
  return await ApiService.request(endpoint, options)
}
const state = {
  suppliers: [],
  loading: false,
  error: null
}
const getters = {
  allSuppliers: (state) => state.suppliers,
  suppliersCount: (state) => state.suppliers.length,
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
  SET_SUPPLIERS(state, suppliers) {
    state.suppliers = suppliers
  },
  ADD_SUPPLIER(state, supplier) {
    state.suppliers.push(supplier)
  },
  UPDATE_SUPPLIER(state, updatedSupplier) {
    const index = state.suppliers.findIndex(s => s.id === updatedSupplier.id)
    if (index !== -1) {
      state.suppliers.splice(index, 1, updatedSupplier)
    }
  },
  REMOVE_SUPPLIER(state, supplierId) {
    state.suppliers = state.suppliers.filter(s => s.id !== supplierId)
  },
  CLEAR_ERROR(state) {
    state.error = null
  }
}
const actions = {
  async fetchSuppliers({ commit }) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      const response = await apiRequest('/suppliers')
      commit('SET_SUPPLIERS', response.suppliers || [])
    } catch (error) {
      commit('SET_ERROR', error.message)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async createSupplier({ commit }, supplierData) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      const newSupplier = await apiRequest('/suppliers', {
        method: 'POST',
        body: JSON.stringify(supplierData)
      })
      commit('ADD_SUPPLIER', newSupplier)
      return newSupplier
    } catch (error) {
      commit('SET_ERROR', error.message)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async fetchSupplierById({ commit }, supplierId) {
    commit('CLEAR_ERROR')
    try {
      const supplier = await apiRequest(`/suppliers/${supplierId}`)
      return supplier
    } catch (error) {
      commit('SET_ERROR', error.message)
      throw error
    }
  },
  async updateSupplierAddress({ commit }, supplierData) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      const updatedSupplier = await apiRequest('/suppliers', {
        method: 'PUT',
        body: JSON.stringify(supplierData)
      })
      commit('UPDATE_SUPPLIER', updatedSupplier)
      return updatedSupplier
    } catch (error) {
      commit('SET_ERROR', error.message)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async deleteSupplier({ commit }, supplierId) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      const deletedSupplier = await apiRequest('/suppliers', {
        method: 'DELETE',
        body: JSON.stringify({ id: supplierId })
      })
      commit('REMOVE_SUPPLIER', supplierId)
      return deletedSupplier
    } catch (error) {
      commit('SET_ERROR', error.message)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  }
}
export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
