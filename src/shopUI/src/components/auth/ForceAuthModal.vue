<template>
  <div class="force-auth-overlay">
    <div class="force-auth-modal">
      <div class="force-auth-header">
        <h2>Требуется авторизация</h2>
        <p>Войдите в систему для продолжения работы</p>
      </div>

      <div class="force-auth-tabs">
        <button 
          @click="activeTab = 'login'"
          :class="{ active: activeTab === 'login' }"
        >
          Вход
        </button>
        <button
          @click="activeTab = 'register'"
          :class="{ active: activeTab === 'register' }"
        >
          Регистрация
        </button>
        <button 
          @click="activeTab = 'reset'"
          :class="{ active: activeTab === 'reset' }"
        >
          Восстановить
        </button>
      </div>

      <div class="force-auth-content">
        
        <div v-if="activeTab === 'login'" class="auth-form">
          <div class="form-group">
            <label>Email:</label>
            <input 
              v-model="loginData.email" 
              type="email" 
              placeholder="Введите email"
              @keyup.enter="handleLogin"
            />
          </div>
          <div class="form-group">
            <label>Пароль:</label>
            <input 
              v-model="loginData.password" 
              type="password" 
              placeholder="Введите пароль"
              @keyup.enter="handleLogin"
            />
          </div>
          <button @click="handleLogin" :disabled="loading" class="auth-btn">
            {{ loading ? 'Вход...' : 'Войти' }}
          </button>
        </div>

        
        <div v-if="activeTab === 'register'" class="auth-form">
          <div class="form-group">
            <label>Email:</label>
            <input 
              v-model="registerData.email" 
              type="email" 
              placeholder="Введите email"
            />
          </div>
          <div class="form-group">
            <label>Имя:</label>
            <input 
              v-model="registerData.name" 
              type="text" 
              placeholder="Введите имя"
            />
          </div>
          <div class="form-group">
            <label>Фамилия:</label>
            <input 
              v-model="registerData.surname" 
              type="text" 
              placeholder="Введите фамилию"
            />
          </div>
          <div class="form-group">
            <label>Телефон:</label>
            <input 
              v-model="registerData.phoneNumber" 
              type="tel" 
              placeholder="Введите номер телефона"
            />
          </div>
          <div class="form-group">
            <label>Пароль:</label>
            <input 
              v-model="registerData.password" 
              type="password" 
              placeholder="Введите пароль"
            />
          </div>
          <button @click="handleRegister" :disabled="loading" class="auth-btn">
            {{ loading ? 'Регистрация...' : 'Зарегистрироваться' }}
          </button>
        </div>

        
        <div v-if="activeTab === 'reset'" class="auth-form">
          <div class="form-group">
            <label>Email:</label>
            <input 
              v-model="resetData.email" 
              type="email" 
              placeholder="Введите email для восстановления"
              @keyup.enter="handleReset"
            />
          </div>
          <button @click="handleReset" :disabled="loading" class="auth-btn">
            {{ loading ? 'Отправка...' : 'Восстановить пароль' }}
          </button>
          <div class="reset-info">
            <small>Новый пароль будет отправлен на указанный email</small>
          </div>
        </div>
      </div>

      <div class="force-auth-footer">
        <small>⚠️ Это окно нельзя закрыть без авторизации</small>
      </div>
    </div>
  </div>
</template>

<script>
import { AuthService } from '@/services/AuthService'

export default {
  name: 'ForceAuthModal',
  
  data() {
    return {
      activeTab: 'login',
      loading: false,
      loginData: {
        email: '',
        password: ''
      },
      registerData: {
        email: '',
        password: '',
        name: '',
        surname: '',
        phoneNumber: ''
      },
      resetData: {
        email: ''
      }
    }
  },
  
  methods: {
    async handleLogin() {

      this.loading = true
      try {
        const response = await AuthService.login(this.loginData)
        

        this.$store.commit('auth/SET_USER', {
          email: this.loginData.email,
          name: 'Пользователь'
        })
        this.$store.commit('auth/SET_TOKEN', response.token)
        
        this.$store.dispatch('notifications/showSuccess', 'Добро пожаловать в shop!')
      } catch (error) {
        let errorMessage = 'Произошла ошибка при входе'
        
        if (error.name === 'TypeError' || error.message.includes('fetch')) {
          errorMessage = 'Ошибка соединения с сервером. Проверьте подключение к интернету'
        } else if (error.message) {
          errorMessage = error.message
        }
        
        this.$store.dispatch('notifications/showError', errorMessage)
      } finally {
        this.loading = false
      }
    },

    async handleRegister() {

      this.loading = true
      try {
        await AuthService.register(this.registerData)
        
        this.$store.dispatch('notifications/showSuccess', 'Регистрация успешна! Теперь войдите в систему.')
        
        this.activeTab = 'login'
        this.loginData.email = this.registerData.email
        

        this.registerData = {
          email: '',
          password: '',
          name: '',
          surname: '',
          phoneNumber: ''
        }
      } catch (error) {
        let errorMessage = 'Произошла ошибка при регистрации'
        
        if (error.name === 'TypeError' || error.message.includes('fetch')) {
          errorMessage = 'Ошибка соединения с сервером. Проверьте подключение к интернету'
        } else if (error.message) {
          errorMessage = error.message
        }
        
        this.$store.dispatch('notifications/showError', errorMessage)
      } finally {
        this.loading = false
      }
    },

    async handleReset() {

      this.loading = true
      try {
        await AuthService.resetPassword(this.resetData.email)
        
        this.$store.dispatch('notifications/showSuccess', 'Инструкции по восстановлению пароля отправлены на email')
        
        this.activeTab = 'login'
        this.loginData.email = this.resetData.email
        this.resetData.email = ''
      } catch (error) {
        let errorMessage = 'Произошла ошибка при восстановлении пароля'
        
        if (error.name === 'TypeError' || error.message.includes('fetch')) {
          errorMessage = 'Ошибка соединения с сервером. Проверьте подключение к интернету'
        } else if (error.message) {
          errorMessage = error.message
        }
        
        this.$store.dispatch('notifications/showError', errorMessage)
      } finally {
        this.loading = false
      }
    }
  },

  mounted() {

    this.handleKeydown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
      }
    }
    
    document.addEventListener('keydown', this.handleKeydown, true)
    document.body.style.overflow = 'hidden'
  },

  beforeUnmount() {
    if (this.handleKeydown) {
      document.removeEventListener('keydown', this.handleKeydown, true)
    }
    document.body.style.overflow = ''
  }
}
</script>

<style scoped>
.force-auth-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.force-auth-modal {
  background: white;
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  width: 400px;
  max-width: 90vw;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}

.force-auth-header {
  padding: 20px;
  text-align: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 8px 8px 0 0;
}

.force-auth-header h2 {
  margin: 0 0 8px 0;
  font-size: 20px;
}

.force-auth-header p {
  margin: 0;
  opacity: 0.9;
  font-size: 14px;
}

.force-auth-tabs {
  display: flex;
  border-bottom: 1px solid #eee;
}

.force-auth-tabs button {
  flex: 1;
  padding: 12px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.force-auth-tabs button:hover {
  background: #f5f5f5;
}

.force-auth-tabs button.active {
  background: #667eea;
  color: white;
}

.force-auth-content {
  padding: 20px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.form-group label {
  font-weight: 500;
  color: #333;
  font-size: 14px;
}

.form-group input {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
}

.form-group input.error {
  border-color: #e74c3c;
  background-color: #fff5f5;
}

.error-message {
  color: #e74c3c;
  font-size: 12px;
  margin-top: 4px;
  display: block;
}

.auth-btn {
  padding: 12px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.auth-btn:hover:not(:disabled) {
  background: #5a6fd8;
}

.auth-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.reset-info {
  text-align: center;
  margin-top: 10px;
}

.reset-info small {
  color: #666;
  font-size: 12px;
}

.force-auth-footer {
  padding: 15px 20px;
  text-align: center;
  background: #f9f9f9;
  border-radius: 0 0 8px 8px;
}

.force-auth-footer small {
  color: #e74c3c;
  font-size: 12px;
}

@media (max-width: 480px) {
  .force-auth-modal {
    width: 95vw;
  }
  
  .force-auth-tabs {
    flex-direction: column;
  }
}
</style>
