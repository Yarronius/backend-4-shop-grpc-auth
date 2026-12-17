import { AuthService } from '@/services/AuthService'

export default {
  namespaced: true,
  
  state: {
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('authToken') || null,
    isAuthenticated: !!localStorage.getItem('authToken'),
    loading: false,
    error: null
  },
  mutations: {
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    
    SET_ERROR(state, error) {
      state.error = error
    },
    
    SET_USER(state, user) {
      state.user = user
      state.isAuthenticated = !!user
      if (user) {
        localStorage.setItem('user', JSON.stringify(user))
      } else {
        localStorage.removeItem('user')
      }
    },
    
    SET_TOKEN(state, token) {
      state.token = token
      if (token) {
        localStorage.setItem('authToken', token)
        state.isAuthenticated = true
      } else {
        localStorage.removeItem('authToken')
        state.isAuthenticated = false
      }
    },
    
    LOGOUT(state) {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      localStorage.removeItem('authToken')
      localStorage.removeItem('user')
      localStorage.removeItem('userEmail')
    }
  },
  actions: {
    async register({ commit }, userData) {
      try {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)
        
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(userData)
        })
        
        const data = await response.json()
        
        if (response.ok) {
          return { success: true, data }
        } else {
          if (data.errors && Array.isArray(data.errors)) {
            const errorMessages = data.errors.map(err => `${err.field}: ${err.message}`).join('; ')
            throw new Error(errorMessages)
          } else {
            throw new Error(data.response || data.message || 'Ошибка регистрации')
          }
        }
      } catch (error) {
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async login({ commit }, credentials) {
      try {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)
        
        const response = await fetch('/api/auth/auth', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(credentials)
        })
        
        const data = await response.json()
        
        if (response.ok && data.token) {
          commit('SET_TOKEN', data.token)
          localStorage.setItem('userEmail', credentials.email)
          return { success: true, data }
        } else {
          if (data.errors && Array.isArray(data.errors)) {
            const errorMessages = data.errors.map(err => `${err.field}: ${err.message}`).join('; ')
            throw new Error(errorMessages)
          } else {
            throw new Error(data.message || data.response || 'Ошибка авторизации')
          }
        }
      } catch (error) {
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async resetPassword({ commit }, email) {
      try {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)
        
        const response = await fetch('/api/auth/reset', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email })
        })
        
        const data = await response.json()
        
        if (response.ok) {
          return { success: true, data }
        } else {
          if (data.errors && Array.isArray(data.errors)) {
            const errorMessages = data.errors.map(err => `${err.field}: ${err.message}`).join('; ')
            throw new Error(errorMessages)
          } else {
            throw new Error(data.response || data.message || 'Ошибка восстановления пароля')
          }
        }
      } catch (error) {
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async changePassword({ commit }, passwordData) {
      try {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)
        
        const data = await AuthService.changePassword(passwordData)
        return { success: true, data }
      } catch (error) {
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    logout({ commit }) {
      commit('LOGOUT')
    },
    checkAuth({ commit, state }) {
      if (state.token) {
        commit('SET_TOKEN', state.token)
      }
    }
  },
  getters: {
    isAuthenticated: state => state.isAuthenticated,
    user: state => state.user,
    token: state => state.token,
    loading: state => state.loading,
    error: state => state.error
  }
}
