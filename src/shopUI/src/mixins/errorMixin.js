export default {
  data() {
    return {
      errorVisible: false,
      errorMessage: ''
    }
  },
  methods: {
    showError(message) {
      const cleanMessage = message.replace(/^Ошибка:\s*/, '')
      this.errorMessage = cleanMessage
      this.errorVisible = true
    },
    hideError() {
      this.errorVisible = false
      this.errorMessage = ''
    }
  }
}
