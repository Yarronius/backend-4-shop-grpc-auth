import { config } from '@/config/api'
export class AuthService {
  
  static getAuthHeaders() {
    const token = localStorage.getItem('authToken')
    return token ? {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    } : {
      'Content-Type': 'application/json'
    }
  }
  static async register(userData) {
    try {
      const response = await fetch(`${config.API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: userData.email,
          name: userData.name,
          surname: userData.surname,
          phoneNumber: userData.phoneNumber,
          password: userData.password
        })
      })
      if (!response.ok) {
        let errorMessage = 'Ошибка регистрации'
        try {
          const data = await response.json()
          if (data.errors && Array.isArray(data.errors)) {
            errorMessage = data.errors.map(err => `${err.field}: ${err.message}`).join('; ')
          } else {
            errorMessage = data.response || data.message || `Ошибка сервера: ${response.status}`
          }
        } catch {
          errorMessage = `Ошибка сервера: ${response.status} ${response.statusText}`
        }
        throw new Error(errorMessage)
      }
      const data = await response.json()
      
      if ((data.response || data.message) && (!data.token && !data.success && !data.id)) {
        throw new Error(data.response || data.message)
      }
      
      return data
    } catch (error) {
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Не удается подключиться к серверу')
      }
      throw error
    }
  }
  static async login(credentials) {
    try {
      const response = await fetch(`${config.API_BASE_URL}/auth/auth`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password
        })
      })
      if (!response.ok) {
        let errorMessage = 'Ошибка авторизации'
        try {
          const data = await response.json()
          if (data.errors && Array.isArray(data.errors)) {
            errorMessage = data.errors.map(err => `${err.field}: ${err.message}`).join('; ')
          } else {
            errorMessage = data.message || data.response || `Ошибка сервера: ${response.status}`
          }
        } catch {
          errorMessage = `Ошибка сервера: ${response.status} ${response.statusText}`
        }
        throw new Error(errorMessage)
      }
      const data = await response.json()
      
      if ((data.response || data.message) && !data.token) {
        throw new Error(data.response || data.message)
      }
      
      if (data.token) {
        localStorage.setItem('authToken', data.token)
      }
      
      return data
    } catch (error) {
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Не удается подключиться к серверу')
      }
      throw error
    }
  }
  static async resetPassword(email) {
    try {
      const response = await fetch(`${config.API_BASE_URL}/auth/reset`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      })
      if (!response.ok) {
        let errorMessage = 'Ошибка восстановления пароля'
        try {
          const data = await response.json()
          if (data.errors && Array.isArray(data.errors)) {
            errorMessage = data.errors.map(err => `${err.field}: ${err.message}`).join('; ')
          } else {
            errorMessage = data.response || data.message || `Ошибка сервера: ${response.status}`
          }
        } catch {
          errorMessage = `Ошибка сервера: ${response.status} ${response.statusText}`
        }
        throw new Error(errorMessage)
      }
      const data = await response.json()
      
      if ((data.response || data.message) && !data.success) {
        throw new Error(data.response || data.message)
      }
      
      return data
    } catch (error) {
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Не удается подключиться к серверу')
      }
      throw error
    }
  }
  static async changePassword(passwordData) {
    try {
      const response = await fetch(`${config.API_BASE_URL}/auth/changepass`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({
          oldPassword: passwordData.oldPassword,
          newPassword: passwordData.newPassword
        })
      })
      if (!response.ok) {
        let errorMessage = 'Ошибка смены пароля'
        try {
          const data = await response.json()
          if (data.errors && Array.isArray(data.errors)) {
            errorMessage = data.errors.map(err => `${err.field}: ${err.message}`).join('; ')
          } else {
            errorMessage = data.response || data.message || `Ошибка сервера: ${response.status}`
          }
        } catch {
          errorMessage = `Ошибка сервера: ${response.status} ${response.statusText}`
        }
        throw new Error(errorMessage)
      }
      const data = await response.json()
      
      if ((data.response || data.message) && !data.success) {
        throw new Error(data.response || data.message)
      }
      
      return data
    } catch (error) {
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Не удается подключиться к серверу')
      }
      throw error
    }
  }
  static logout() {
    localStorage.removeItem('authToken')
  }
  static getToken() {
    return localStorage.getItem('authToken')
  }
  static isAuthenticated() {
    return !!this.getToken()
  }
}
