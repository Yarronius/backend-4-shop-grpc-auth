<template>
  <div class="page">
    <BaseSection title="Поставщики">
      <div v-if="isLoading" class="loading-container">
        <SkeletonGrid :count="12" type="supplier" />
      </div>
      
      <div v-else-if="allSuppliers.length === 0" class="empty">
        Поставщики не найдены
      </div>
      
      <div v-else class="suppliers-grid">
        <UniversalCard
          v-for="supplier in allSuppliers"
          :key="supplier.id"
          :item="supplier"
          type="supplier"
          @click="viewSupplier"
        />
      </div>
    </BaseSection>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import BaseSection from '../components/common/BaseSection.vue'
import UniversalCard from '../components/common/UniversalCard.vue'
import SkeletonGrid from '../components/common/SkeletonGrid.vue'

export default {
  name: 'SuppliersView',
  components: {
    BaseSection,
    UniversalCard,
    SkeletonGrid
  },
  computed: {
    ...mapGetters('suppliers', [
      'allSuppliers',
      'isLoading'
    ])
  },
  async mounted() {
    await this.loadSuppliers()
  },
  methods: {
    ...mapActions('suppliers', [
      'fetchSuppliers'
    ]),
    ...mapActions('notifications', [
      'showError'
    ]),
    
    async loadSuppliers() {
      try {
        await this.fetchSuppliers()
      } catch (error) {
        this.showError('Не удалось загрузить поставщиков. Проверьте соединение с сервером.')
      }
    },
    
    viewSupplier(supplier) {


    }
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  padding: 16px;
  background-color: #f9fafb;
}

.suppliers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 320px));
  justify-content: start; 
  gap: 20px; 
  min-height: calc(100vh - 120px);
}

.loading-container {
  min-height: calc(100vh - 120px);
}

.error, .empty {
  text-align: center;
  padding: 40px;
  color: var(--gray-500);
  min-height: calc(100vh - 120px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.error {
  color: #7d2d2d;
}

@media (max-width: 768px) {
  .suppliers-grid {
    grid-template-columns: 1fr;
  }
  
  .page {
    padding: 8px;
  }
  
  .loading-container,
  .suppliers-grid,
  .error,
  .empty {
    min-height: calc(100vh - 80px);
  }
}
</style>
