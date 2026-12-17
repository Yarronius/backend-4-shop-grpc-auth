<template>
  <div class="auth-guard">
    
    <div v-if="loading" class="auth-guard__loading">
      <div class="auth-guard__spinner"></div>
      <p class="auth-guard__loading-text">Проверка авторизации...</p>
    </div>
    
    
    <div v-else-if="isAuthenticated" class="auth-guard__content">
      <slot />
    </div>
    
    
    <div v-else class="auth-guard__blocked">
      <div class="auth-guard__blocked-content">
        <div class="auth-guard__blocked-icon">🔒</div>
        <h2 class="auth-guard__blocked-title">Доступ ограничен</h2>
        <p class="auth-guard__blocked-message">
          Для просмотра этого содержимого необходимо авторизоваться
        </p>
        <div class="auth-guard__blocked-features">
          <div class="auth-guard__feature">
            <span class="auth-guard__feature-icon">🛍️</span>
            <span>Просмотр товаров</span>
          </div>
          <div class="auth-guard__feature">
            <span class="auth-guard__feature-icon">📊</span>
            <span>Управление поставщиками</span>
          </div>
          <div class="auth-guard__feature">
            <span class="auth-guard__feature-icon">👥</span>
            <span>Работа с клиентами</span>
          </div>
          <div class="auth-guard__feature">
            <span class="auth-guard__feature-icon">📈</span>
            <span>Аналитика и отчеты</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AuthGuard',
  
  computed: {
    isAuthenticated() {
      return this.$store.state.auth.isAuthenticated
    },
    
    loading() {
      return this.$store.state.auth.loading
    }
  }
}
</script>

<style scoped>
.auth-guard {
  min-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.auth-guard__loading {
  text-align: center;
  padding: 40px 20px;
}

.auth-guard__spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.auth-guard__loading-text {
  margin: 0;
  color: var(--gray-600);
  font-size: 16px;
}

.auth-guard__content {
  width: 100%;
  height: 100%;
}

.auth-guard__blocked {
  padding: 40px 20px;
  text-align: center;
  max-width: 500px;
  width: 100%;
}

.auth-guard__blocked-content {
  background: white;
  padding: 40px 30px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 2px solid #ecf0f1;
}

.auth-guard__blocked-icon {
  font-size: 64px;
  margin-bottom: 20px;
  opacity: 0.7;
}

.auth-guard__blocked-title {
  margin: 0 0 12px 0;
  color: #2c3e50;
  font-size: 24px;
  font-weight: 600;
}

.auth-guard__blocked-message {
  margin: 0 0 30px 0;
  color: #7f8c8d;
  font-size: 16px;
  line-height: 1.5;
}

.auth-guard__blocked-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-top: 30px;
}

.auth-guard__feature {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #f8f9fa;
  border-radius: 8px;
  color: #6c757d;
  font-size: 14px;
  font-weight: 500;
}

.auth-guard__feature-icon {
  margin-right: 10px;
  font-size: 16px;
}

@media (max-width: 768px) {
  .auth-guard__blocked-content {
    padding: 30px 20px;
  }
  
  .auth-guard__blocked-features {
    grid-template-columns: 1fr;
  }
  
  .auth-guard__blocked-title {
    font-size: 20px;
  }
  
  .auth-guard__blocked-message {
    font-size: 14px;
  }
}
</style>
