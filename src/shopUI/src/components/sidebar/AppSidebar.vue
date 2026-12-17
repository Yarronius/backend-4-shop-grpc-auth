<template>
  <aside class="sidebar">
    
    <template v-if="currentPage === 'Products'">
      <div class="sidebar__section">
        <ProductApiPanel />
      </div>
      
      <div class="sidebar__section">
        <ImageApiPanel />
      </div>
    </template>
    
    
    <template v-if="currentPage === 'Suppliers'">
      <div class="sidebar__section">
        <SupplierApiPanel />
      </div>
    </template>
    
    
    <template v-if="currentPage === 'Clients'">
      <div class="sidebar__section">
        <ClientApiPanel />
      </div>
    </template>
  </aside>
</template>

<script>
import ProductApiPanel from '../common/ProductApiPanel.vue'
import ImageApiPanel from '../common/ImageApiPanel.vue'
import SupplierApiPanel from '../common/SupplierApiPanel.vue'
import ClientApiPanel from '../common/ClientApiPanel.vue'

export default {
  name: 'AppSidebar',
  components: {
    ProductApiPanel,
    ImageApiPanel,
    SupplierApiPanel,
    ClientApiPanel
  },
  computed: {
    currentPage() {
      return this.$route.name
    }
  }
}
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 60px; 
  left: 0;
  width: 280px;
  height: calc(100vh - 60px);
  background: var(--primary-white);
  border-right: 1px solid var(--gray-200);
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  overflow-y: auto;
  z-index: 50;
}

.sidebar__section {
  width: 100%;
}

@media (max-width: 768px) {
  .sidebar {
    position: relative;
    top: 0;
    width: 100%;
    height: auto;
    border-right: none;
    border-bottom: 1px solid var(--gray-200);
  }
}
</style>
