<template>
  <div class="auth-button">
    
    <div v-if="isAuthenticated" class="auth-button__authenticated">
      <BaseButton 
        variant="success"
        @click="showUserMenu = !showUserMenu"
        class="auth-button__user"
      >
        <span class="auth-button__user-icon">👤</span>
        Профиль
      </BaseButton>
      
      
      <div v-if="showUserMenu" class="auth-button__menu">
        
        <div class="auth-button__user-info">
          <div class="auth-button__user-name">{{ user?.name || 'Пользователь' }}</div>
          <div class="auth-button__user-email">{{ userEmail || 'email@example.com' }}</div>
        </div>
        <div class="auth-button__menu-divider"></div>
        
        <button @click="openChangePasswordModal" class="auth-button__menu-item">
          Сменить пароль
        </button>
        <button @click="handleLogout" class="auth-button__menu-item auth-button__menu-item--danger">
          Выйти
        </button>
      </div>
    </div>
    
    
    <BaseButton 
      v-else
      variant="primary"
      @click="showAuthModal = true"
      class="auth-button__login"
    >
      Войти
    </BaseButton>

    
    <AuthModal 
      v-if="showAuthModal"
      @close="showAuthModal = false"
    />

    
    <ChangePasswordModal
      v-if="showChangePasswordModal"
      @close="showChangePasswordModal = false"
    />
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import BaseButton from '../common/BaseButton.vue'
import AuthModal from './AuthModal.vue'
import ChangePasswordModal from './ChangePasswordModal.vue'

export default {
  name: 'AuthButton',
  
  components: {
    BaseButton,
    AuthModal,
    ChangePasswordModal
  },
  
  data() {
    return {
      showAuthModal: false,
      showChangePasswordModal: false,
      showUserMenu: false
    }
  },
  
  computed: {
    ...mapGetters('auth', ['isAuthenticated', 'user']),
    userEmail() {
      return localStorage.getItem('userEmail')
    }
  },
  
  methods: {
    ...mapActions('auth', ['logout']),
    
    handleLogout() {
      this.logout()
      this.showUserMenu = false
      this.$store.dispatch('notifications/showSuccess', 'Вы успешно вышли из системы')
    },
    
    openChangePasswordModal() {
      this.showChangePasswordModal = true
      this.showUserMenu = false
    }
  },
  
  mounted() {

    document.addEventListener('click', (e) => {
      if (!this.$el.contains(e.target)) {
        this.showUserMenu = false
      }
    })
  }
}
</script>

<style scoped>
.auth-button {
  position: relative;
  display: inline-block;
}

.auth-button__authenticated {
  position: relative;
}

.auth-button__user {
  display: flex;
  align-items: center;
  gap: 8px;
}

.auth-button__user-icon {
  font-size: 16px;
}

.auth-button__menu {
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  min-width: 200px;
  margin-top: 4px;
}

.auth-button__menu-item {
  display: block;
  width: 100%;
  padding: 12px 16px;
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
  color: #2c3e50;
  font-size: 14px;
  transition: background-color 0.2s;
}

.auth-button__menu-item:hover {
  background-color: #f8f9fa;
}

.auth-button__menu-item--danger {
  color: #e74c3c;
}

.auth-button__menu-item--danger:hover {
  background-color: #fee;
}

.auth-button__menu-item:first-child {
  border-radius: 8px 8px 0 0;
}

.auth-button__menu-item:last-child {
  border-radius: 0 0 8px 8px;
}

.auth-button__user-info {
  padding: 12px 16px;
  border-bottom: 1px solid #e1e5e9;
}

.auth-button__user-name {
  font-weight: 600;
  color: #2c3e50;
  font-size: 14px;
  margin-bottom: 4px;
}

.auth-button__user-email {
  color: #7f8c8d;
  font-size: 12px;
}

.auth-button__menu-divider {
  height: 1px;
  background-color: #e1e5e9;
  margin: 8px 0;
}
</style>
