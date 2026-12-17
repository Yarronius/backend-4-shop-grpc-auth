<template>
  <div id="app">
    <AppHeader />
    <div class="app__content">
      <AppSidebar 
        v-if="showSidebar"
        @search="handleSearch"
      />
      <main class="app__main" :class="{ 'app__main--full': !showSidebar }">
        <router-view v-if="isAuthenticated" />
        <div v-else class="auth-required">
          <h2>Требуется авторизация</h2>
          <p>Войдите в систему для просмотра содержимого</p>
        </div>
      </main>
    </div>
    <NotificationContainer />
    

    <ForceAuthModal v-if="!isAuthenticated" />
  </div>
</template>

<script>
import AppHeader from './components/header/AppHeader.vue'
import AppSidebar from './components/sidebar/AppSidebar.vue'
import NotificationContainer from './components/common/NotificationContainer.vue'
import { ForceAuthModal } from './components/auth'

export default {
  name: 'App',
  components: {
    AppHeader,
    AppSidebar,
    NotificationContainer,
    ForceAuthModal
  },
  computed: {
    showSidebar() {
      return this.$route.name === 'Products' || this.$route.name === 'Suppliers' || this.$route.name === 'Clients'
    },
    
    isAuthenticated() {
      return this.$store.state.auth.isAuthenticated
    }
  },
  methods: {
    handleSearch(query) {
    }
  },
  
  created() {

    const token = localStorage.getItem('authToken')
    if (token) {
      this.$store.commit('auth/SET_TOKEN', token)
      this.$store.commit('auth/SET_USER', { name: 'Пользователь' })
    }
  }
}
</script>

<style scoped>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.auth-required {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  color: #666;
}

.auth-required h2 {
  margin: 0 0 10px 0;
  color: #333;
}

.auth-required p {
  margin: 0;
  opacity: 0.7;
}

.app__content {
  flex: 1;
  display: flex;
  padding-top: 60px; 
}

.app__main {
  flex: 1;
  background: var(--gray-100);
  padding-left: 280px; 
  overflow-y: auto;
  height: calc(100vh - 60px);
}

.app__main--full {
  padding-left: 0; 
}

@media (max-width: 768px) {
  .app__content {
    flex-direction: column;
    padding-top: 60px;
  }
  
  .app__main {
    padding-left: 0;
    height: auto;
  }
}
</style>
