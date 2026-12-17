<template>
  <header class="header">
    <div class="header__left">
      <AppLogo />
      <AppNavbar />
    </div>
    <div class="header__right">
      <BaseButton 
        variant="primary" 
        @click="openSwagger"
      >
        Swagger
      </BaseButton>
      <BaseButton 
        variant="default" 
        @click="openPgAdmin"
      >
        pgAdmin
      </BaseButton>
      <AuthButton />
    </div>
  </header>
</template>

<script>
import AppLogo from './AppLogo.vue'
import AppNavbar from './AppNavbar.vue'
import BaseButton from '../common/BaseButton.vue'
import AuthButton from '../auth/AuthButton.vue'
import { config } from '@/config/api'

export default {
  name: 'AppHeader',
  components: {
    AppLogo,
    AppNavbar,
    AuthButton,
    BaseButton
  },
  methods: {
    openSwagger() {

      window.open(config.SWAGGER_URL, '_blank')
    },
    openPgAdmin() {

      window.open(config.PGADMIN_URL, '_blank')
    }
  }
}
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  padding: 0 24px;
  border-bottom: 1px solid var(--gray-200);
  background: var(--primary-white);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header__left {
  display: flex;
  align-items: center;
  gap: 32px;
}

.header__right {
  display: flex;
  align-items: center;
  gap: 12px;
}
</style>
