import { config } from '@/config/api'
export class ApiService {
  static getHeaders() {
    const token = localStorage.getItem('authToken')
    const headers = {
      'Content-Type': 'application/json'
    }
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
    
    return headers
  }
  static async request(url, options = {}) {
    const fullUrl = `${config.API_BASE_URL}${url}`
    
    const requestOptions = {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options.headers
      }
    }
    const response = await fetch(fullUrl, requestOptions)
    
    if (response.status === 401) {
      localStorage.removeItem('authToken')
      window.location.reload()
      return
    }
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.message || errorData.error || 'Ошибка сервера')
    }
    
    return response.json()
  }
  static async get(url, options = {}) {
    return this.request(url, {
      method: 'GET',
      ...options
    })
  }
  static async post(url, data, options = {}) {
    return this.request(url, {
      method: 'POST',
      body: JSON.stringify(data),
      ...options
    })
  }
  static async put(url, data, options = {}) {
    return this.request(url, {
      method: 'PUT',
      body: JSON.stringify(data),
      ...options
    })
  }
  static async delete(url, options = {}) {
    return this.request(url, {
      method: 'DELETE',
      ...options
    })
  }
}