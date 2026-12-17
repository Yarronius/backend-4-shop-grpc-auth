<template>
  <div class="page">
    <BaseSection title="Продукты">
      <div v-if="isLoading" class="loading-container">
        <SkeletonGrid :count="12" type="product" />
      </div>
      
      <div v-else-if="allProducts.length === 0" class="empty">
        Продукты не найдены
      </div>
      
      <div v-else class="products-grid">
        <UniversalCard
          v-for="product in allProducts"
          :key="product.id"
          :item="product"
          type="product"
          @click="viewProduct"
        />
      </div>
    </BaseSection>
    <ErrorDisplay />
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import BaseSection from '../components/common/BaseSection.vue'
import UniversalCard from '../components/common/UniversalCard.vue'
import SkeletonGrid from '../components/common/SkeletonGrid.vue'
import ErrorDisplay from '../components/common/ErrorDisplay.vue'
import errorMixin from '../mixins/errorMixin.js'

export default {
  name: 'ProductsView',
  mixins: [errorMixin],
  components: {
    BaseSection,
    UniversalCard,
    SkeletonGrid,
    ErrorDisplay
  },
  computed: {
    ...mapGetters('products', [
      'allProducts',
      'isLoading'
    ])
  },
  async mounted() {
    await this.loadProducts()
  },
  methods: {
    ...mapActions('products', [
      'fetchProducts'
    ]),
    
    async loadProducts() {
      try {
        await this.fetchProducts()
      } catch (error) {
        this.showError('Не удалось загрузить продукты. Проверьте соединение с сервером.')
      }
    },
    
    viewProduct(product) {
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

.products-grid {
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
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .page {
    padding: 8px;
  }
  
  .loading-container,
  .products-grid,
  .error,
  .empty {
    min-height: calc(100vh - 80px);
  }
}
</style>
