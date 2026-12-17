<template>
  <div class="api-panel">
    <h3 class="api-panel__title">Клиенты API</h3>
    <div class="api-panel__actions">
      <BaseButton 
        variant="primary" 
        @click="openCreateModal"
        class="api-panel__button"
      >
        Добавление клиента
      </BaseButton>
      
      <BaseButton 
        variant="default" 
        @click="openSearchModal"
        class="api-panel__button"
      >
        Поиск клиента по имени и фамилии
      </BaseButton>
      
      <BaseButton 
        variant="default" 
        @click="refreshClients"
        class="api-panel__button"
      >
        Получение всех клиентов
      </BaseButton>
      
      <BaseButton 
        variant="default" 
        @click="openUpdateModal"
        class="api-panel__button"
      >
        Обновление адреса клиента
      </BaseButton>
      
      <BaseButton 
        variant="danger" 
        @click="openDeleteModal"
        class="api-panel__button"
      >
        Удаление клиента по ID
      </BaseButton>
    </div>

    
    <BaseModal 
      :visible="createModalVisible" 
      title="Добавить нового клиента"
      @close="closeCreateModal"
    >
      <div class="modal-form">
        <div class="form-group">
          <label>Имя</label>
          <input 
            v-model="createForm.client_name" 
            type="text" 
            placeholder="Введите имя клиента"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label>Фамилия</label>
          <input 
            v-model="createForm.client_surname" 
            type="text" 
            placeholder="Введите фамилию клиента"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label>Дата рождения</label>
          <input 
            v-model="createForm.birthday" 
            type="date" 
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label>Пол</label>
          <select v-model="createForm.gender" class="form-input">
            <option value="">Выберите пол</option>
            <option value="male">Мужской</option>
            <option value="female">Женский</option>
          </select>
        </div>
        
        
        <div class="address-section">
          <h4>Адрес</h4>
          
          <div class="form-group">
            <label>Страна</label>
            <input 
              v-model="createForm.address.country" 
              type="text" 
              placeholder="Введите страну"
              class="form-input"
            />
          </div>
          
          <div class="form-group">
            <label>Город</label>
            <input 
              v-model="createForm.address.city" 
              type="text" 
              placeholder="Введите город"
              class="form-input"
            />
          </div>
          
          <div class="form-group">
            <label>Улица</label>
            <input 
              v-model="createForm.address.street" 
              type="text" 
              placeholder="Введите улицу"
              class="form-input"
            />
          </div>
        </div>
        
        <div class="modal-actions">
          <BaseButton variant="default" @click="closeCreateModal">
            Отмена
          </BaseButton>
          <BaseButton 
            variant="primary" 
            @click="createClient" 
            :disabled="isCreating"
          >
            {{ isCreating ? 'Создание...' : 'Создать' }}
          </BaseButton>
        </div>
      </div>
    </BaseModal>

    
    <BaseModal 
      :visible="searchModalVisible" 
      title="Поиск клиента"
      @close="closeSearchModal"
    >
      <div class="modal-form">
        <div class="form-group">
          <label>Имя</label>
          <input 
            v-model="searchForm.name" 
            type="text" 
            placeholder="Введите имя"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label>Фамилия</label>
          <input 
            v-model="searchForm.surname" 
            type="text" 
            placeholder="Введите фамилию"
            class="form-input"
          />
        </div>
        
        <div class="modal-actions">
          <BaseButton variant="default" @click="closeSearchModal">
            Отмена
          </BaseButton>
          <BaseButton 
            variant="primary" 
            @click="searchClients" 
            :disabled="isSearching"
          >
            {{ isSearching ? 'Поиск...' : 'Найти' }}
          </BaseButton>
        </div>
      </div>
    </BaseModal>

    
    <BaseModal 
      :visible="updateModalVisible" 
      title="Обновить адрес клиента"
      @close="closeUpdateModal"
    >
      <div class="modal-form">
        <div class="form-group">
          <label>ID клиента</label>
          <input 
            v-model="updateForm.clientId" 
            type="text" 
            placeholder="Введите ID клиента"
            class="form-input"
          />
        </div>
        
        
        <div class="address-section">
          <h4>Новый адрес</h4>
          
          <div class="form-group">
            <label>Страна</label>
            <input 
              v-model="updateForm.address.country" 
              type="text" 
              placeholder="Введите страну"
              class="form-input"
            />
          </div>
          
          <div class="form-group">
            <label>Город</label>
            <input 
              v-model="updateForm.address.city" 
              type="text" 
              placeholder="Введите город"
              class="form-input"
            />
          </div>
          
          <div class="form-group">
            <label>Улица</label>
            <input 
              v-model="updateForm.address.street" 
              type="text" 
              placeholder="Введите улицу"
              class="form-input"
            />
          </div>
        </div>
        
        <div class="modal-actions">
          <BaseButton variant="default" @click="closeUpdateModal">
            Отмена
          </BaseButton>
          <BaseButton 
            variant="primary" 
            @click="updateClient" 
            :disabled="isUpdating"
          >
            {{ isUpdating ? 'Обновление...' : 'Обновить' }}
          </BaseButton>
        </div>
      </div>
    </BaseModal>

    
    <BaseModal 
      :visible="deleteModalVisible" 
      title="Удалить клиента"
      @close="closeDeleteModal"
    >
      <div class="modal-form">
        <div class="form-group">
          <label>ID клиента</label>
          <input 
            v-model="deleteForm.id" 
            type="text" 
            placeholder="Введите ID клиента для удаления"
            class="form-input"
          />
        </div>
        
        <div class="modal-actions">
          <BaseButton variant="default" @click="closeDeleteModal">
            Отмена
          </BaseButton>
          <BaseButton 
            variant="danger" 
            @click="deleteClient" 
            :disabled="isDeleting"
          >
            {{ isDeleting ? 'Удаление...' : 'Удалить' }}
          </BaseButton>
        </div>
      </div>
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
import ErrorDisplay from './ErrorDisplay.vue'
import errorMixin from '../../mixins/errorMixin.js'

export default {
  name: 'ClientApiPanel',
  components: {
    BaseButton,
    BaseModal,
    ErrorDisplay
  },
  mixins: [errorMixin],
  data() {
    return {
      createModalVisible: false,
      searchModalVisible: false,
      updateModalVisible: false,
      deleteModalVisible: false,
      isCreating: false,
      isSearching: false,
      isUpdating: false,
      isDeleting: false,
      
      createForm: {
        client_name: '',
        client_surname: '',
        birthday: '',
        gender: '',
        address: {
          country: '',
          city: '',
          street: ''
        }
      },
      
      searchForm: {
        name: '',
        surname: ''
      },
      
      updateForm: {
        clientId: '',
        address: {
          country: '',
          city: '',
          street: ''
        }
      },
      
      deleteForm: {
        id: ''
      }
    }
  },
  methods: {
    ...mapActions('clients', {
      storeCreateClient: 'createClient',
      storeFetchClients: 'fetchClients',
      storeUpdateClient: 'updateClient', 
      storeDeleteClient: 'deleteClient', 
      storeSearchClients: 'searchClients'
    }),
    ...mapActions('notifications', ['showSuccess']),
    
    openCreateModal() {
      this.createModalVisible = true
    },
    
    closeCreateModal() {
      this.createModalVisible = false
      this.resetCreateForm()
    },
    
    openSearchModal() {
      this.searchModalVisible = true
    },
    
    closeSearchModal() {
      this.searchModalVisible = false
      this.resetSearchForm()
    },
    
    openUpdateModal() {
      this.updateModalVisible = true
    },
    
    closeUpdateModal() {
      this.updateModalVisible = false
      this.resetUpdateForm()
    },
    
    openDeleteModal() {
      this.deleteModalVisible = true
    },
    
    closeDeleteModal() {
      this.deleteModalVisible = false
      this.resetDeleteForm()
    },
    
    async createClient() {
      console.log('Начинаем создание клиента')
      console.log('Отправляем запрос')
      this.isCreating = true
      try {
        await this.storeCreateClient(this.createForm)
        this.showSuccess('Клиент успешно создан')
        this.closeCreateModal()
      } catch (error) {
        console.error('Ошибка при создании клиента в компоненте:', error)
        this.showError(error.message)
      } finally {
        this.isCreating = false
      }
    },
    
    async searchClients() {
      this.isSearching = true
      try {
        await this.storeSearchClients({ 
          surname: this.searchForm.surname,
          name: this.searchForm.name 
        })
        this.showSuccess('Поиск клиентов выполнен')
        this.closeSearchModal()
      } catch (error) {
        this.showError(error.message)
      } finally {
        this.isSearching = false
      }
    },
    
    async updateClient() {
      this.isUpdating = true
      try {
        await this.storeUpdateClient({
          clientId: this.updateForm.clientId,
          clientData: { address: this.updateForm.address }
        })
        this.showSuccess('Адрес клиента успешно обновлён')
        this.closeUpdateModal()
      } catch (error) {
        this.showError(error.message)
      } finally {
        this.isUpdating = false
      }
    },
    
    async deleteClient() {
      this.isDeleting = true
      try {
        await this.storeDeleteClient(this.deleteForm.id)
        this.showSuccess('Клиент успешно удалён')
        this.closeDeleteModal()
      } catch (error) {
        this.showError(error.message)
      } finally {
        this.isDeleting = false
      }
    },
    
    async refreshClients() {
      try {
        await this.storeFetchClients()
        this.showSuccess('Список клиентов обновлён')
      } catch (error) {
        this.showError(error.message)
      }
    },
    
    resetCreateForm() {
      this.createForm = {
        client_name: '',
        client_surname: '',
        birthday: '',
        gender: '',
        address: {
          country: '',
          city: '',
          street: ''
        }
      }
    },
    
    resetSearchForm() {
      this.searchForm = {
        name: '',
        surname: ''
      }
    },
    
    resetUpdateForm() {
      this.updateForm = {
        clientId: '',
        address: {
          country: '',
          city: '',
          street: ''
        }
      }
    },
    
    resetDeleteForm() {
      this.deleteForm = {
        id: ''
      }
    }
  }
}
</script>

<style scoped>
.api-panel {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.api-panel__title {
  margin: 0 0 20px 0;
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
}

.api-panel__actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.api-panel__button {
  width: 100%;
}

.modal-form {
  padding: 20px 0;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  font-weight: 500;
  color: #374151;
}

.form-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #3b82f6;
}

.address-section {
  background: #f9fafb;
  padding: 16px;
  border-radius: 8px;
  margin: 16px 0;
}

.address-section h4 {
  margin: 0 0 12px 0;
  font-size: 16px;
  color: #374151;
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
}

@media (max-width: 768px) {
  .modal-actions {
    flex-direction: column;
  }
}
</style>
