<template>
  <div class="api-panel">
    <h3 class="api-panel__title">Продукты API</h3>
    <div class="api-panel__actions">
      <BaseButton 
        variant="primary" 
        @click="openCreateModal"
        class="api-panel__button"
      >
        Добавить продукт
      </BaseButton>
      <BaseButton 
        variant="default" 
        @click="refreshProducts"
        class="api-panel__button"
      >
        Обновить список
      </BaseButton>
      <BaseButton 
        variant="default" 
        @click="openStockModal"
        class="api-panel__button"
      >
        Изменить остатки
      </BaseButton>
      <BaseButton 
        variant="default" 
        @click="openDeleteModal"
        class="api-panel__button"
      >
        Удалить продукт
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
      title="Изменить остатки"
      @close="closeStockModal"
    >
      <div class="stock-form">
        <div class="form-group">
          <label class="form-label">ID продукта</label>
          <input 
            v-model="stockData.id"
            type="text" 
            required
            class="form-input"
            placeholder="UUID продукта"
          />
        </div>
        <div class="form-group">
          <label class="form-label">Количество для списания</label>
          <input 
            v-model.number="stockData.quantity"
            type="number" 
            min="1"
            required
            class="form-input"
            placeholder="Количество"
          />
        </div>
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeStockModal">
          Отмена
        </BaseButton>
        <BaseButton variant="primary" @click="handleUpdateStock">
          Списать
        </BaseButton>
      </template>
    </BaseModal>

    
    <BaseModal 
      :visible="deleteModalVisible" 
      title="Удалить продукт"
      @close="closeDeleteModal"
    >
      <div class="delete-form">
        <div class="form-group">
          <label class="form-label">ID продукта</label>
          <input 
            v-model="deleteData.id"
            type="text" 
            required
            class="form-input"
            placeholder="UUID продукта"
          />
        </div>
        <p class="warning-text">
          Это действие нельзя отменить. Продукт будет удален навсегда.
        </p>
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeDeleteModal">
          Отмена
        </BaseButton>
        <BaseButton variant="primary" @click="handleDeleteProduct">
          Удалить
        </BaseButton>
      </template>
    </BaseModal>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import BaseButton from '../common/BaseButton.vue'
import BaseModal from '../common/BaseModal.vue'
import ProductForm from '../common/ProductForm.vue'

export default {
  name: 'ApiPanel',
  components: {
    BaseButton,
    BaseModal,
    ProductForm
  },
  data() {
    return {
      createModalVisible: false,
      stockModalVisible: false,
      deleteModalVisible: false,
      stockData: {
        id: '',
        quantity: 1
      },
      deleteData: {
        id: ''
      }
    }
  },
  methods: {
    ...mapActions('products', [
      'fetchProducts',
      'createProduct',
      'updateStock',
      'deleteProduct'
    ]),
    ...mapActions('notifications', [
      'showError',
      'showSuccess',
      'showInfo'
    ]),


    openCreateModal() {
      this.createModalVisible = true
    },
    closeCreateModal() {
      this.createModalVisible = false
      this.$refs.createForm?.resetForm()
    },
    
    openStockModal() {
      this.stockModalVisible = true
    },
    closeStockModal() {
      this.stockModalVisible = false
      this.stockData = { id: '', quantity: 1 }
    },
    
    openDeleteModal() {
      this.deleteModalVisible = true
    },
    closeDeleteModal() {
      this.deleteModalVisible = false
      this.deleteData = { id: '' }
    },


    async submitCreateForm() {
      this.$refs.createForm?.handleSubmit()
    },

    async handleCreateProduct(productData) {
      this.showInfo('Создание продукта...')
      
      try {
        await this.createProduct(productData)
        this.showSuccess('Продукт успешно создан')
        this.closeCreateModal()

        await this.fetchProducts()
      } catch (error) {
        this.showError(`Ошибка создания: ${error.message}`)
      }
    },

    async refreshProducts() {
      this.showInfo('Обновление списка продуктов...')
      
      try {
        await this.fetchProducts()
        this.showSuccess('Список продуктов обновлен')
      } catch (error) {
        this.showError(`Ошибка обновления: ${error.message}`)
      }
    },

    async handleUpdateStock() {
      if (!this.stockData.id || !this.stockData.quantity) return
      
      this.showInfo('Изменение остатков...')
      
      try {
        await this.updateStock({
          id: this.stockData.id,
          quantity: this.stockData.quantity
        })
        this.showSuccess('Остатки успешно изменены')
        this.closeStockModal()

        await this.fetchProducts()
      } catch (error) {
        this.showError(`Ошибка изменения остатков: ${error.message}`)
      }
    },

    async handleDeleteProduct() {
      if (!this.deleteData.id) return
      
      this.showInfo('Удаление продукта...')
      
      try {
        await this.deleteProduct(this.deleteData.id)
        this.showSuccess('Продукт успешно удален')
        this.closeDeleteModal()

        await this.fetchProducts()
      } catch (error) {
        this.showError(`Ошибка удаления: ${error.message}`)
      }
    }
  }
}
</script>

<style scoped>
.api-panel {
  width: 100%;
}

.api-panel__title {
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--primary-black);
}

.api-panel__actions {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
  margin-bottom: 16px;
}

.api-panel__button {
  width: 100%;
  font-size: 12px;
  padding: 8px 12px;
  text-align: center;
}


.stock-form, .delete-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.form-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--gray-600);
}

.form-input {
  padding: 8px 12px;
  border: 1px solid var(--gray-300);
  border-radius: var(--border-radius);
  font-size: 14px;
  font-family: var(--font-family);
  background: var(--primary-white);
  color: var(--gray-600);
}

.form-input:focus {
  outline: none;
  border-color: var(--gray-500);
}

.warning-text {
  color: #7d2d2d;
  background: #fdeaea;
  padding: 8px;
  border-radius: var(--border-radius);
  font-size: 14px;
  margin: 0;
}
</style>
