<template>
  <BaseModal @close="$emit('close')">
    <template #header>
      <div class="auth-modal__header">
        <h2 class="auth-modal__title">
          {{ modalTitle }}
        </h2>
        <div class="auth-modal__tabs">
          <button 
            @click="activeTab = 'login'"
            :class="['auth-modal__tab', { 'auth-modal__tab--active': activeTab === 'login' }]"
          >
            Вход
          </button>
          <button 
            @click="activeTab = 'register'"
            :class="['auth-modal__tab', { 'auth-modal__tab--active': activeTab === 'register' }]"
          >
            Регистрация
          </button>
          <button 
            @click="activeTab = 'reset'"
            :class="['auth-modal__tab', { 'auth-modal__tab--active': activeTab === 'reset' }]"
          >
            Забыли пароль?
          </button>
        </div>
      </div>
    </template>

    <template #default>
      <div class="auth-modal__content">
        
        <LoginForm 
          v-if="activeTab === 'login'"
          @success="handleAuthSuccess"
          @switch-to-register="activeTab = 'register'"
          @switch-to-reset="activeTab = 'reset'"
        />
        
        
        <RegisterForm 
          v-if="activeTab === 'register'"
          @success="handleRegisterSuccess"
          @switch-to-login="activeTab = 'login'"
        />
        
        
        <ResetPasswordForm 
          v-if="activeTab === 'reset'"
          @success="handleResetSuccess"
          @switch-to-login="activeTab = 'login'"
        />
      </div>
    </template>
  </BaseModal>
</template>

<script>
import BaseModal from '../common/BaseModal.vue'
import LoginForm from './LoginForm.vue'
import RegisterForm from './RegisterForm.vue'
import ResetPasswordForm from './ResetPasswordForm.vue'

export default {
  name: 'AuthModal',
  
  components: {
    BaseModal,
    LoginForm,
    RegisterForm,
    ResetPasswordForm
  },
  
  emits: ['close'],
  
  data() {
    return {
      activeTab: 'login'
    }
  },
  
  computed: {
    modalTitle() {
      const titles = {
        login: 'Авторизация',
        register: 'Регистрация',
        reset: 'Восстановление пароля'
      }
      return titles[this.activeTab] || 'Авторизация'
    }
  },
  
  methods: {
    handleAuthSuccess() {
      this.$store.dispatch('notifications/showSuccess', 'Вы успешно авторизовались!')
      this.$emit('close')
    },
    
    handleRegisterSuccess() {
      this.$store.dispatch('notifications/showSuccess', 'Регистрация прошла успешно! Теперь вы можете войти в систему.')
      this.activeTab = 'login'
    },
    
    handleResetSuccess() {
      this.$store.dispatch('notifications/showSuccess', 'Инструкции по восстановлению пароля отправлены на ваш email.')
      this.activeTab = 'login'
    }
  }
}
</script>

<style scoped>
.auth-modal__header {
  text-align: center;
}

.auth-modal__title {
  margin: 0 0 20px 0;
  color: #2c3e50;
  font-size: 24px;
  font-weight: 600;
}

.auth-modal__tabs {
  display: flex;
  border-bottom: 2px solid #ecf0f1;
  margin-bottom: 20px;
}

.auth-modal__tab {
  flex: 1;
  padding: 12px 16px;
  background: none;
  border: none;
  cursor: pointer;
  color: #7f8c8d;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s;
  border-bottom: 2px solid transparent;
}

.auth-modal__tab:hover {
  color: #3498db;
}

.auth-modal__tab--active {
  color: #3498db;
  border-bottom-color: #3498db;
}

.auth-modal__content {
  min-height: 300px;
}
</style>
