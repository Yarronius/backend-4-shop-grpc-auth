import { config } from '@/config/api'
const API_BASE_URL = config.API_BASE_URL
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`
  const config = {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options
  }
  const response = await fetch(url, config)
  if (!response.ok) {
    let errorMessage = `HTTP error! status: ${response.status}`
    
    try {
      const errorData = await response.json()
      
      if (errorData.message) {
        errorMessage = errorData.message
      } else if (errorData.errors && Array.isArray(errorData.errors)) {
        const validationMessages = errorData.errors
          .map(error => `${error.field}: ${error.message}`)
          .join(', ')
        errorMessage = validationMessages
      } else if (typeof errorData === 'string') {
        errorMessage = errorData
      }
    } catch (e) {
      console.warn('Could not parse error response:', e)
    }
    
    throw new Error(errorMessage)
  }
  return response.json()
}
async function apiRequestBytes(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`
  const config = {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options
  }
  const response = await fetch(url, config)
  if (!response.ok) {
    let errorMessage = `HTTP error! status: ${response.status}`
    
    try {
      const errorData = await response.json()
      
      if (errorData.message) {
        errorMessage = errorData.message
      } else if (errorData.errors && Array.isArray(errorData.errors)) {
        const validationMessages = errorData.errors
          .map(error => `${error.field}: ${error.message}`)
          .join(', ')
        errorMessage = validationMessages
      } else if (typeof errorData === 'string') {
        errorMessage = errorData
      }
    } catch (e) {
      console.warn('Could not parse error response:', e)
    }
    
    throw new Error(errorMessage)
  }
  return response.arrayBuffer()
}
const state = {
  images: {},
  isLoading: false,
  error: null
}
const getters = {
  getImageById: (state) => (id) => state.images[id] || null,
  isLoading: (state) => state.isLoading,
  hasError: (state) => !!state.error,
  errorMessage: (state) => state.error
}
const mutations = {
  SET_LOADING(state, isLoading) {
    state.isLoading = isLoading
  },
  SET_ERROR(state, error) {
    state.error = error
  },
  CLEAR_ERROR(state) {
    state.error = null
  },
  SET_IMAGE(state, image) {
    state.images[image.id] = image
  },
  REMOVE_IMAGE(state, imageId) {
    delete state.images[imageId]
  }
}
const actions = {
  async createImage({ commit }, { productId, imageBytes }) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      const newImage = await apiRequest('/images', {
        method: 'POST',
        body: JSON.stringify({ id: productId, image: imageBytes })
      })
      const imageObj = { id: productId, image: newImage.image }
      commit('SET_IMAGE', imageObj)
      return imageObj
    } catch (error) {
      commit('SET_ERROR', error.message)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async fetchImageById({ commit }, imageId) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      const arrayBuffer = await apiRequestBytes(`/images/${imageId}`)
      const byteArray = new Uint8Array(arrayBuffer)
      const image = { id: imageId, image: Array.from(byteArray) }
      commit('SET_IMAGE', image)
      return image
    } catch (error) {
      commit('SET_ERROR', error.message)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async fetchImageByProductId({ commit }, productId) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {

      const arrayBuffer = await apiRequestBytes('/images/product', {
        method: 'POST',
        body: JSON.stringify({ id: productId })
      })

      const byteArray = new Uint8Array(arrayBuffer)
      const image = { id: productId, image: Array.from(byteArray) }

      commit('SET_IMAGE', image)
      return image
    } catch (error) {
      console.error('Error fetching image by product ID:', error)
      commit('SET_ERROR', error.message)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async updateImage({ commit }, { imageId, imageBytes }) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      const updatedImage = await apiRequest('/images', {
        method: 'PUT',
        body: JSON.stringify({ id: imageId, image: imageBytes })
      })
      const imageObj = { id: imageId, image: updatedImage.image }
      commit('SET_IMAGE', imageObj)
      return imageObj
    } catch (error) {
      commit('SET_ERROR', error.message)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async deleteImage({ commit }, imageId) {
    commit('SET_LOADING', true)
    commit('CLEAR_ERROR')
    try {
      await apiRequest('/images', {
        method: 'DELETE',
        body: JSON.stringify({ id: imageId })
      })
      commit('REMOVE_IMAGE', imageId)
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
