<template>
  <div class="api-panel">
    <h3 class="api-panel__title">Продукты API</h3>
    <div class="api-panel__actions">
      <BaseButton 
        variant="primary" 
        @click="openCreateModal"
        class="api-panel__button"
      >
        Добавление товара
      </BaseButton>
      
      <BaseButton 
        variant="default" 
        @click="openStockModal"
        class="api-panel__button"
      >
        Уменьшение количества товара
      </BaseButton>
      
      <BaseButton 
        variant="default" 
        @click="openGetByIdModal"
        class="api-panel__button"
      >
        Получение товара по ID
      </BaseButton>
      
      <BaseButton 
        variant="default" 
        @click="refreshProducts"
        class="api-panel__button"
      >
        Получение всех доступных товаров
      </BaseButton>
      
      <BaseButton 
        variant="danger" 
        @click="openDeleteModal"
        class="api-panel__button"
      >
        Удаление товара по ID
      </BaseButton>
    </div>

    
    <BaseModal 
      :visible="createModalVisible" 
      title="Добавить новый продукт"
      @close="closeCreateModal"
    >
      <ProductForm ref="createForm" @submit="handleCreateProduct" />
      <template #footer>
        <BaseButton variant="default" @click="closeCreateModal">
          Отмена
        </BaseButton>
        <BaseButton variant="primary" @click="submitCreateForm">
          Создать
        </BaseButton>
      </template>
    </BaseModal>

    
    <BaseModal 
      :visible="stockModalVisible" 
      title="Изменить остатки товара"
      @close="closeStockModal"
    >
      <div class="form-group">
        <label>ID товара:</label>
        <input 
          v-model="stockForm.productId" 
          type="text" 
          class="form-input"
          placeholder="Введите ID товара"
        />
      </div>
      <div class="form-group">
        <label>Количество для уменьшения:</label>
        <input 
          v-model.number="stockForm.quantity" 
          type="number" 
          min="1"
          class="form-input"
          placeholder="Введите количество"
        />
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeStockModal">
          Отмена
        </BaseButton>
        <BaseButton variant="primary" @click="handleDecreaseStock">
          Уменьшить
        </BaseButton>
      </template>
    </BaseModal>

    
    <BaseModal 
      :visible="getByIdModalVisible" 
      title="Получить товар по ID"
      @close="closeGetByIdModal"
    >
      <div class="form-group">
        <label>ID товара:</label>
        <input 
          v-model="getByIdForm.productId" 
          type="text" 
          class="form-input"
          placeholder="Введите ID товара"
        />
      </div>
      <div v-if="foundProduct" class="product-info">
        <h4>Найденный товар:</h4>
        <pre>{{ JSON.stringify(foundProduct, null, 2) }}</pre>
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeGetByIdModal">
          Закрыть
        </BaseButton>
        <BaseButton variant="primary" @click="handleGetById">
          Найти
        </BaseButton>
      </template>
    </BaseModal>

    
    <BaseModal 
      :visible="deleteModalVisible" 
      title="Удалить товар"
      @close="closeDeleteModal"
    >
      <div class="form-group">
        <label>ID товара для удаления:</label>
        <input 
          v-model="deleteForm.productId" 
          type="text" 
          class="form-input"
          placeholder="Введите ID товара"
        />
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeDeleteModal">
          Отмена
        </BaseButton>
        <BaseButton variant="danger" @click="handleDeleteProduct">
          Удалить
        </BaseButton>
      </template>
    </BaseModal>
  </div>

  
  <ErrorDisplay 
    :visible="errorVisible" 
    :message="errorMessage" 
    @close="hideError" 
  />
</template>

<script>
import { mapActions } from 'vuex'
import BaseButton from './BaseButton.vue'
import BaseModal from './BaseModal.vue'
import ProductForm from './ProductForm.vue'
import ErrorDisplay from './ErrorDisplay.vue'
import errorMixin from '../../mixins/errorMixin.js'

export default {
  name: 'ProductApiPanel',
  components: {
    BaseButton,
    BaseModal,
    ProductForm,
    ErrorDisplay
  },
  mixins: [errorMixin],
  data() {
    return {
      createModalVisible: false,
      stockModalVisible: false,
      getByIdModalVisible: false,
      deleteModalVisible: false,
      foundProduct: null,
      stockForm: {
        productId: '',
        quantity: 1
      },
      getByIdForm: {
        productId: ''
      },
      deleteForm: {
        productId: ''
      }
    }
  },
  methods: {
    ...mapActions('products', ['createProduct', 'fetchProducts', 'fetchProductById', 'decreaseStock', 'deleteProduct']),
    ...mapActions('notifications', ['showSuccess']),


    openCreateModal() {
      this.createModalVisible = true
    },
    closeCreateModal() {
      this.createModalVisible = false
    },
    async submitCreateForm() {
      if (this.$refs.createForm) {
        await this.$refs.createForm.submit()
      }
    },
    async handleCreateProduct(productData) {
      try {
        await this.createProduct(productData)
        this.showSuccess('Продукт успешно создан')
        this.closeCreateModal()
      } catch (error) {
        this.showError(error.message)
      }
    },


    async refreshProducts() {
      try {
        await this.fetchProducts()
        this.showSuccess('Список продуктов обновлён')
      } catch (error) {
        this.showError(error.message)
      }
    },


    openStockModal() {
      this.stockModalVisible = true
    },
    closeStockModal() {
      this.stockModalVisible = false
      this.stockForm = { productId: '', quantity: 1 }
    },
    async handleDecreaseStock() {
      try {
        await this.decreaseStock({
          productId: this.stockForm.productId,
          quantity: this.stockForm.quantity
        })
        this.showSuccess('Остатки успешно изменены')
        this.closeStockModal()
      } catch (error) {
        this.showError(error.message)
      }
    },


    openGetByIdModal() {
      this.getByIdModalVisible = true
    },
    closeGetByIdModal() {
      this.getByIdModalVisible = false
      this.getByIdForm = { productId: '' }
      this.foundProduct = null
    },
    async handleGetById() {
      try {
        const product = await this.fetchProductById(this.getByIdForm.productId)
        this.foundProduct = product
      } catch (error) {
        this.showError(error.message)
        this.foundProduct = null
      }
    },


    openDeleteModal() {
      this.deleteModalVisible = true
    },
    closeDeleteModal() {
      this.deleteModalVisible = false
      this.deleteForm = { productId: '' }
    },
    async handleDeleteProduct() {
      try {
        await this.deleteProduct(this.deleteForm.productId)
        this.showSuccess('Продукт успешно удалён')
        this.closeDeleteModal()
      } catch (error) {
        this.showError(error.message)
      }
    }
  }
}
</script>

<style scoped>
.api-panel {
  background: var(--primary-white);
  border-radius: var(--border-radius);
  padding: 20px;
  margin-bottom: 20px;
}

.api-panel__title {
  margin: 0 0 16px 0;
  color: var(--primary-black);
  font-size: 18px;
  font-weight: 600;
}

.api-panel__actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.api-panel__button {
  width: 100%;
  justify-content: flex-start;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 4px;
  font-weight: 500;
  color: var(--primary-black);
}

.form-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--gray-300);
  border-radius: var(--border-radius);
  font-size: 14px;
}

.form-input:focus {
  outline: none;
  border-color: var(--primary-blue);
}

.product-info {
  margin-top: 16px;
  padding: 12px;
  background: var(--gray-50);
  border-radius: var(--border-radius);
}

.product-info h4 {
  margin: 0 0 8px 0;
  color: var(--primary-black);
}

.product-info pre {
  margin: 0;
  font-size: 12px;
  color: var(--gray-700);
  white-space: pre-wrap;
  word-wrap: break-word;
}
</style>
