import { ApiService } from '@/services/ApiService'
async function apiRequest(endpoint, options = {}) {
  return await ApiService.request(endpoint, options)
}
const state = {
  clients: [],
  loading: false,
  error: null
}
const mutations = {
  SET_CLIENTS(state, clients) {
    state.clients = clients
  },
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  SET_ERROR(state, error) {
    state.error = error
  },
  ADD_CLIENT(state, client) {
    state.clients.push(client)
  },
  UPDATE_CLIENT(state, updatedClient) {
    const index = state.clients.findIndex(c => c.id === updatedClient.id)
    if (index !== -1) {
      state.clients.splice(index, 1, updatedClient)
    }
  },
  REMOVE_CLIENT(state, clientId) {
    state.clients = state.clients.filter(c => c.id !== clientId)
  }
}
const actions = {
  async fetchClients({ commit }) {
    commit('SET_LOADING', true)
    commit('SET_ERROR', null)
    try {
      const response = await apiRequest('/clients')
      commit('SET_CLIENTS', response.clients || [])
    } catch (error) {
      commit('SET_ERROR', error.message || 'Ошибка загрузки клиентов')
      console.error('Ошибка загрузки клиентов:', error)
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async createClient({ commit }, clientData) {
    commit('SET_LOADING', true)
    commit('SET_ERROR', null)
    try {

      const normalizeGender = (g) => {
        if (g === null || g === undefined) return null
        const s = String(g).trim()
        if (!s) return ''
        const low = s.toLowerCase()
        if (low === 'm' || low === 'male') return 'male'
        if (low === 'f' || low === 'female') return 'female'
        return s
      }
      const formattedData = {
        ...clientData,
        birthday: clientData.birthday ? `${clientData.birthday}T00:00:00+00:00` : null,
        gender: normalizeGender(clientData.gender)
      }

      
      const response = await apiRequest('/clients', {
        method: 'POST',
        body: JSON.stringify(formattedData)
      })

      commit('ADD_CLIENT', response)
      return response
    } catch (error) {
      console.error('Полная ошибка создания клиента:', error)
      commit('SET_ERROR', error.message || 'Ошибка создания клиента')
      console.error('Ошибка создания клиента:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async updateClient({ commit }, { clientId, clientData }) {
    commit('SET_LOADING', true)
    commit('SET_ERROR', null)
    try {

      const requestData = {
        clientId: clientId,
        address: clientData.address
      }

      
      const response = await apiRequest('/clients', {
        method: 'PUT',
        body: JSON.stringify(requestData)
      })

      commit('UPDATE_CLIENT', response)
      return response
    } catch (error) {
      console.error('Полная ошибка обновления клиента:', error)
      commit('SET_ERROR', error.message || 'Ошибка обновления клиента')
      console.error('Ошибка обновления клиента:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async deleteClient({ commit }, clientId) {
    commit('SET_LOADING', true)
    commit('SET_ERROR', null)
    try {
      console.log('Удаление клиента с ID:', clientId)
      const requestData = { id: clientId }
      console.log('Отправляем данные для удаления:', requestData)
      
      await apiRequest('/clients', {
        method: 'DELETE',
        body: JSON.stringify(requestData)
      })
      console.log('Клиент успешно удален')
      commit('REMOVE_CLIENT', clientId)
    } catch (error) {
      console.error('Полная ошибка удаления клиента:', error)
      commit('SET_ERROR', error.message || 'Ошибка удаления клиента')
      console.error('Ошибка удаления клиента:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  async searchClients({ commit }, { name, surname }) {
    commit('SET_LOADING', true)
    commit('SET_ERROR', null)
    try {
      console.log('Поиск клиентов:', { name, surname })
      const searchUrl = `/clients/${encodeURIComponent(surname)}/${encodeURIComponent(name)}`
      console.log('URL поиска:', searchUrl)
      
      const response = await apiRequest(searchUrl)
      console.log('Результат поиска:', response)
      commit('SET_CLIENTS', response || [])
      return response
    } catch (error) {
      console.error('Полная ошибка поиска клиентов:', error)
      commit('SET_ERROR', error.message || 'Ошибка поиска клиентов')
      console.error('Ошибка поиска клиентов:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  }
}
const getters = {
  clients: state => state.clients,
  loading: state => state.loading,
  error: state => state.error,
  clientsCount: state => state.clients.length
}
export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}
