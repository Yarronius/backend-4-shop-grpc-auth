<template>
  <router-link to="/" class="logo">
    <h1 class="logo__title">shop</h1>
    <p class="logo__subtitle">___</p>
  </router-link>
</template>

<script>
export default {
  name: 'AppLogo'
}
</script>

<style scoped>
.logo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-decoration: none;
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.logo:hover {
  opacity: 0.8;
}

.logo__title {
  margin: 0;
  font-size: 24px;
  font-weight: bold;
  color: var(--primary-black);
  line-height: 1;
}

.logo__subtitle {
  margin: 2px 0 0 0;
  font-size: 10px;
  color: var(--gray-400);
  line-height: 1;
}
</style>
