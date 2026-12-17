let notificationId = 0
const state = {
  notifications: []
}
const mutations = {
  ADD_NOTIFICATION(state, notification) {
    state.notifications.push({ id: ++notificationId, ...notification })
  },
  REMOVE_NOTIFICATION(state, id) {
    state.notifications = state.notifications.filter(n => n.id !== id)
  }
}
const actions = {
  showError({ commit }, message) {
    commit('ADD_NOTIFICATION', { message, type: 'error', duration: 7000 })
  },
  showSuccess({ commit }, message) {
    commit('ADD_NOTIFICATION', { message, type: 'success', duration: 4000 })
  },
  removeNotification({ commit }, id) {
    commit('REMOVE_NOTIFICATION', id)
  }
}
const getters = {
  hasNotifications: state => state.notifications.length > 0
}
export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}
