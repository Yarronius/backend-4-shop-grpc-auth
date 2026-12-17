<template>
  <div class="api-panel">
    <h3 class="api-panel__title">Поставщики API</h3>
    <div class="api-panel__actions">
      <BaseButton 
        variant="primary" 
        @click="openCreateModal"
        class="api-panel__button"
      >
        Добавление поставщика
      </BaseButton>
      
      <BaseButton 
        variant="default" 
        @click="openUpdateAddressModal"
        class="api-panel__button"
      >
        Изменение адреса поставщика
      </BaseButton>
      
      <BaseButton 
        variant="default" 
        @click="openGetByIdModal"
        class="api-panel__button"
      >
        Получение поставщика по ID
      </BaseButton>
      
      <BaseButton 
        variant="default" 
        @click="refreshSuppliers"
        class="api-panel__button"
      >
        Получение всех поставщиков
      </BaseButton>
      
      <BaseButton 
        variant="danger" 
        @click="openDeleteModal"
        class="api-panel__button"
      >
        Удаление поставщика по ID
      </BaseButton>
    </div>

    
    <BaseModal 
      :visible="createModalVisible" 
      title="Добавить нового поставщика"
      @close="closeCreateModal"
    >
      <form @submit.prevent="handleCreateSupplier">
        <div class="form-group">
          <label class="form-label">Название поставщика</label>
          <input 
            v-model="createForm.name"
            type="text"
            placeholder="Введите название поставщика"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label class="form-label">Страна</label>
          <input 
            v-model="createForm.address.country"
            type="text"
            placeholder="Введите страну"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label class="form-label">Город</label>
          <input 
            v-model="createForm.address.city"
            type="text"
            placeholder="Введите город"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label class="form-label">Улица</label>
          <input 
            v-model="createForm.address.street"
            type="text"
            placeholder="Введите улицу"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label class="form-label">Номер телефона</label>
          <input 
            v-model="createForm.phone_number"
            type="text"
            placeholder="Введите номер телефона"
            class="form-input"
          />
        </div>
        
        <div class="form-actions">
          <BaseButton type="submit" variant="primary">
            Создать поставщика
          </BaseButton>
          <BaseButton type="button" variant="default" @click="closeCreateModal">
            Отмена
          </BaseButton>
        </div>
      </form>
    </BaseModal>

    
    <BaseModal 
      :visible="updateAddressModalVisible" 
      title="Изменить адрес поставщика"
      @close="closeUpdateAddressModal"
    >
      <form @submit.prevent="handleUpdateAddress">
        <div class="form-group">
          <label class="form-label">ID поставщика</label>
          <input 
            v-model="updateAddressForm.supplierId"
            type="text"
            placeholder="Введите UUID поставщика"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label class="form-label">Страна</label>
          <input 
            v-model="updateAddressForm.address.country"
            type="text"
            placeholder="Введите страну"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label class="form-label">Город</label>
          <input 
            v-model="updateAddressForm.address.city"
            type="text"
            placeholder="Введите город"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label class="form-label">Улица</label>
          <input 
            v-model="updateAddressForm.address.street"
            type="text"
            placeholder="Введите улицу"
            class="form-input"
          />
        </div>
        
        <div class="form-actions">
          <BaseButton type="submit" variant="primary">
            Обновить адрес
          </BaseButton>
          <BaseButton type="button" variant="default" @click="closeUpdateAddressModal">
            Отмена
          </BaseButton>
        </div>
      </form>
    </BaseModal>

    
    <BaseModal 
      :visible="getByIdModalVisible" 
      title="Найти поставщика по ID"
      @close="closeGetByIdModal"
    >
      <form @submit.prevent="handleGetById">
        <div class="form-group">
          <label class="form-label">ID поставщика</label>
          <input 
            v-model="getByIdForm.id"
            type="text"
            placeholder="Введите UUID поставщика"
            class="form-input"
          />
        </div>
        
        <div class="form-actions">
          <BaseButton type="submit" variant="primary">
            Найти поставщика
          </BaseButton>
          <BaseButton type="button" variant="default" @click="closeGetByIdModal">
            Отмена
          </BaseButton>
        </div>
      </form>
      
      <div v-if="foundSupplier" class="found-supplier">
        <h4>Найденный поставщик:</h4>
        <div class="supplier-info">
          <p><strong>ID:</strong> {{ foundSupplier.id }}</p>
          <p><strong>Название:</strong> {{ foundSupplier.name }}</p>
          <p><strong>Телефон:</strong> {{ foundSupplier.phone_number }}</p>
          <p><strong>Адрес:</strong> {{ formatAddress(foundSupplier.address) }}</p>
        </div>
      </div>
    </BaseModal>

    
    <BaseModal 
      :visible="deleteModalVisible" 
      title="Удалить поставщика"
      @close="closeDeleteModal"
    >
      <form @submit.prevent="handleDeleteSupplier">
        <div class="form-group">
          <label class="form-label">ID поставщика</label>
          <input 
            v-model="deleteForm.id"
            type="text"
            placeholder="Введите UUID поставщика"
            class="form-input"
          />
        </div>
        
        <div class="form-actions">
          <BaseButton type="submit" variant="danger">
            Удалить поставщика
          </BaseButton>
          <BaseButton type="button" variant="default" @click="closeDeleteModal">
            Отмена
          </BaseButton>
        </div>
      </form>
    </BaseModal>
  </div>

  
  <ErrorDisplay 
    :visible="errorVisible" 
    :message="errorMessage" 
    @close="hideError" 
  />
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import BaseButton from './BaseButton.vue'
import BaseModal from './BaseModal.vue'
import ErrorDisplay from './ErrorDisplay.vue'
import errorMixin from '../../mixins/errorMixin.js'

export default {
  name: 'SupplierApiPanel',
  components: {
    BaseButton,
    BaseModal,
    ErrorDisplay
  },
  mixins: [errorMixin],
  data() {
    return {
      createModalVisible: false,
      updateAddressModalVisible: false,
      getByIdModalVisible: false,
      deleteModalVisible: false,
      foundSupplier: null,
      
      createForm: {
        name: '',
        address: {
          country: '',
          city: '',
          street: ''
        },
        phone_number: ''
      },
      
      updateAddressForm: {
        supplierId: '',
        address: {
          country: '',
          city: '',
          street: ''
        }
      },
      
      getByIdForm: {
        id: ''
      },
      
      deleteForm: {
        id: ''
      }
    }
  },
  computed: {
    ...mapGetters('suppliers', [
      'allSuppliers',
      'isLoading',
      'error'
    ])
  },
  methods: {
    ...mapActions('suppliers', [
      'fetchSuppliers',
      'fetchSupplierById',
      'createSupplier',
      'updateSupplierAddress',
      'deleteSupplier'
    ]),
    ...mapActions('notifications', ['showSuccess']),
    

    openCreateModal() {
      this.createModalVisible = true
    },
    
    closeCreateModal() {
      this.createModalVisible = false
      this.resetCreateForm()
    },
    
    openUpdateAddressModal() {
      this.updateAddressModalVisible = true
    },
    
    closeUpdateAddressModal() {
      this.updateAddressModalVisible = false
      this.resetUpdateAddressForm()
    },
    
    openGetByIdModal() {
      this.getByIdModalVisible = true
    },
    
    closeGetByIdModal() {
      this.getByIdModalVisible = false
      this.resetGetByIdForm()
      this.foundSupplier = null
    },
    
    openDeleteModal() {
      this.deleteModalVisible = true
    },
    
    closeDeleteModal() {
      this.deleteModalVisible = false
      this.resetDeleteForm()
    },
    

    resetCreateForm() {
      this.createForm = {
        name: '',
        address: {
          country: '',
          city: '',
          street: ''
        },
        phone_number: ''
      }
    },
    
    resetUpdateAddressForm() {
      this.updateAddressForm = {
        supplierId: '',
        address: {
          country: '',
          city: '',
          street: ''
        }
      }
    },
    
    resetGetByIdForm() {
      this.getByIdForm = {
        id: ''
      }
    },
    
    resetDeleteForm() {
      this.deleteForm = {
        id: ''
      }
    },
    

    async handleCreateSupplier() {
      try {
        await this.createSupplier(this.createForm)
        this.showSuccess('Поставщик успешно создан')
        this.closeCreateModal()
      } catch (error) {
        this.showError(error.message)
      }
    },
    
    async handleUpdateAddress() {
      try {
        await this.updateSupplierAddress(this.updateAddressForm)
        this.showSuccess('Адрес поставщика успешно обновлён')
        this.closeUpdateAddressModal()
      } catch (error) {
        this.showError(error.message)
      }
    },
    
    async handleGetById() {
      try {
        this.foundSupplier = await this.fetchSupplierById(this.getByIdForm.id)
        this.showSuccess('Поставщик найден')
      } catch (error) {
        this.showError(error.message)
        this.foundSupplier = null
      }
    },
    
    async handleDeleteSupplier() {
      try {
        await this.deleteSupplier(this.deleteForm.id)
        this.showSuccess('Поставщик успешно удалён')
        this.closeDeleteModal()
      } catch (error) {
        this.showError(error.message)
      }
    },
    
    async refreshSuppliers() {
      try {
        await this.fetchSuppliers()
        this.showSuccess('Список поставщиков обновлён')
      } catch (error) {
        this.showError(error.message)
      }
    },
    
    formatAddress(address) {
      if (!address) return 'Адрес не указан'
      const parts = []
      if (address.country) parts.push(address.country)
      if (address.city) parts.push(address.city)
      if (address.street) parts.push(address.street)
      return parts.length > 0 ? parts.join(', ') : 'Адрес не указан'
    }
  }
}
</script>

<style scoped>
.api-panel {
  background: var(--primary-white);
  border-radius: var(--border-radius);
  padding: 24px;
  border: 1px solid var(--gray-200);
}

.api-panel__title {
  margin: 0 0 20px 0;
  font-size: 20px;
  font-weight: 600;
  color: var(--primary-black);
}

.api-panel__actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.api-panel__button {
  width: 100%;
  justify-content: flex-start;
}

.form-group {
  margin-bottom: 16px;
}

.form-label {
  display: block;
  margin-bottom: 6px;
  font-weight: 500;
  color: var(--primary-black);
  font-size: 14px;
}

.form-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--gray-300);
  border-radius: var(--border-radius);
  font-size: 14px;
  transition: border-color 0.2s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--primary-blue);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}

.form-actions .BaseButton {
  flex: 1;
}

.found-supplier {
  margin-top: 20px;
  padding: 16px;
  background: var(--gray-50);
  border-radius: var(--border-radius);
  border: 1px solid var(--gray-200);
}

.found-supplier h4 {
  margin: 0 0 12px 0;
  color: var(--primary-black);
}

.supplier-info p {
  margin: 6px 0;
  font-size: 14px;
  color: var(--gray-700);
}

.supplier-info strong {
  color: var(--primary-black);
}
</style>
