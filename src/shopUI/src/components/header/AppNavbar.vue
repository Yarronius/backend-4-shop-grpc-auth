<template>
  <nav class="navbar">
    <router-link 
      to="/products" 
      class="navbar__link"
      :class="{ 'navbar__link--active': $route.name === 'Products' }"
    >
      Продукты
    </router-link>
    <router-link 
      to="/suppliers" 
      class="navbar__link"
      :class="{ 'navbar__link--active': $route.name === 'Suppliers' }"
    >
      Поставщики
    </router-link>
    <router-link 
      to="/clients" 
      class="navbar__link"
      :class="{ 'navbar__link--active': $route.name === 'Clients' }"
    >
      Клиенты
    </router-link>
  </nav>
</template>

<script>
export default {
  name: 'AppNavbar'
}
</script>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-left: 24px;
}

.navbar__link {
  font-weight: 500;
  color: var(--gray-600);
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.navbar__link:hover {
  color: var(--primary-black);
  background-color: var(--gray-100);
}

.navbar__link--active {
  color: var(--primary-black);
  font-weight: 600;
  background-color: var(--gray-100);
}
</style>
