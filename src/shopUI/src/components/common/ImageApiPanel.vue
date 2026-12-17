<template>
  <div class="api-panel">
    <h3 class="api-panel__title">Изображения API</h3>
    <div class="api-panel__actions">
      <BaseButton 
        variant="primary" 
        @click="openCreateModal"
        class="api-panel__button"
      >
        Добавление изображения
      </BaseButton>
      
      <BaseButton 
        variant="default" 
        @click="openUpdateModal"
        class="api-panel__button"
      >
        Изменение изображения
      </BaseButton>
      
      <BaseButton 
        variant="danger" 
        @click="openDeleteModal"
        class="api-panel__button"
      >
        Удаление изображения по ID
      </BaseButton>
      
      <BaseButton 
        variant="default" 
        @click="openGetByProductModal"
        class="api-panel__button"
      >
        Получение изображения по ID товара
      </BaseButton>
      
      <BaseButton 
        variant="default" 
        @click="openGetByIdModal"
        class="api-panel__button"
      >
        Получение изображения по ID
      </BaseButton>
    </div>

    
    <BaseModal 
      :visible="createModalVisible" 
      title="Добавить изображение"
      @close="closeCreateModal"
    >
      <div class="form-group">
        <label>ID товара:</label>
        <input 
          v-model="createForm.productId" 
          type="text" 
          class="form-input"
          placeholder="Введите ID товара"
        />
      </div>
      <div class="form-group">
        <label>Изображение:</label>
        <input 
          ref="createFileInput"
          type="file" 
          accept="image/*"
          class="form-input"
          @change="handleCreateFileSelect"
        />
      </div>
      <div v-if="createForm.preview" class="image-preview">
        <img :src="createForm.preview" alt="Preview" />
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeCreateModal">
          Отмена
        </BaseButton>
        <BaseButton variant="primary" @click="handleCreateImage">
          Добавить
        </BaseButton>
      </template>
    </BaseModal>

    
    <BaseModal 
      :visible="updateModalVisible" 
      title="Изменить изображение"
      @close="closeUpdateModal"
    >
      <div class="form-group">
        <label>ID изображения:</label>
        <input 
          v-model="updateForm.imageId" 
          type="text" 
          class="form-input"
          placeholder="Введите ID изображения"
        />
      </div>
      <div class="form-group">
        <label>Новое изображение:</label>
        <input 
          ref="updateFileInput"
          type="file" 
          accept="image/*"
          class="form-input"
          @change="handleUpdateFileSelect"
        />
      </div>
      <div v-if="updateForm.preview" class="image-preview">
        <img :src="updateForm.preview" alt="Preview" />
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeUpdateModal">
          Отмена
        </BaseButton>
        <BaseButton variant="primary" @click="handleUpdateImage">
          Изменить
        </BaseButton>
      </template>
    </BaseModal>

    
    <BaseModal 
      :visible="deleteModalVisible" 
      title="Удалить изображение"
      @close="closeDeleteModal"
    >
      <div class="form-group">
        <label>ID изображения:</label>
        <input 
          v-model="deleteForm.imageId" 
          type="text" 
          class="form-input"
          placeholder="Введите ID изображения"
        />
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeDeleteModal">
          Отмена
        </BaseButton>
        <BaseButton variant="danger" @click="handleDeleteImage">
          Удалить
        </BaseButton>
      </template>
    </BaseModal>

    
    <BaseModal 
      :visible="getByProductModalVisible" 
      title="Получить изображение по ID товара"
      @close="closeGetByProductModal"
    >
      <div class="form-group">
        <label>ID товара:</label>
        <input 
          v-model="getByProductForm.productId" 
          type="text" 
          class="form-input"
          placeholder="Введите ID товара"
        />
      </div>
      <div v-if="foundImageByProduct" class="image-result">
        <h4>Изображение товара:</h4>
        <img :src="foundImageByProduct" alt="Product Image" />
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeGetByProductModal">
          Закрыть
        </BaseButton>
        <BaseButton variant="primary" @click="handleGetImageByProduct">
          Получить
        </BaseButton>
      </template>
    </BaseModal>

    
    <BaseModal 
      :visible="getByIdModalVisible" 
      title="Получить изображение по ID"
      @close="closeGetByIdModal"
    >
      <div class="form-group">
        <label>ID изображения:</label>
        <input 
          v-model="getByIdForm.imageId" 
          type="text" 
          class="form-input"
          placeholder="Введите ID изображения"
        />
      </div>
      <div v-if="foundImageById" class="image-result">
        <h4>Найденное изображение:</h4>
        <img :src="foundImageById" alt="Found Image" />
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeGetByIdModal">
          Закрыть
        </BaseButton>
        <BaseButton variant="primary" @click="handleGetImageById">
          Получить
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
import ErrorDisplay from './ErrorDisplay.vue'
import errorMixin from '../../mixins/errorMixin.js'

export default {
  name: 'ImageApiPanel',
  components: {
    BaseButton,
    BaseModal,
    ErrorDisplay
  },
  mixins: [errorMixin],
  data() {
    return {
      createModalVisible: false,
      updateModalVisible: false,
      deleteModalVisible: false,
      getByProductModalVisible: false,
      getByIdModalVisible: false,
      foundImageByProduct: null,
      foundImageById: null,
      createForm: {
        productId: '',
        file: null,
        preview: null
      },
      updateForm: {
        imageId: '',
        file: null,
        preview: null
      },
      deleteForm: {
        imageId: ''
      },
      getByProductForm: {
        productId: ''
      },
      getByIdForm: {
        imageId: ''
      }
    }
  },
  methods: {
    ...mapActions('images', ['createImage', 'updateImage', 'deleteImage', 'fetchImageByProductId', 'fetchImageById']),
    ...mapActions('notifications', ['showSuccess']),


    openCreateModal() {
      this.createModalVisible = true
    },
    closeCreateModal() {
      this.createModalVisible = false
      this.createForm = { productId: '', file: null, preview: null }
    },
    handleCreateFileSelect(event) {
      const file = event.target.files[0]
      if (file) {
        this.createForm.file = file
        const reader = new FileReader()
        reader.onload = (e) => {
          this.createForm.preview = e.target.result
        }
        reader.readAsDataURL(file)
      }
    },
    async handleCreateImage() {
      try {
        if (!this.createForm.file) {

          await this.createImage({
            productId: this.createForm.productId,
            imageBytes: []
          })
          this.showSuccess('Изображение успешно добавлено')
          this.closeCreateModal()
          return
        }
        
        const reader = new FileReader()
        reader.onload = async (e) => {
          const arrayBuffer = e.target.result
          const byteArray = new Uint8Array(arrayBuffer)
          await this.createImage({
            productId: this.createForm.productId,
            imageBytes: Array.from(byteArray)
          })
          this.showSuccess('Изображение успешно добавлено')
          this.closeCreateModal()
        }
        reader.readAsArrayBuffer(this.createForm.file)
      } catch (error) {
        this.showError(error.message)
      }
    },


    openUpdateModal() {
      this.updateModalVisible = true
    },
    closeUpdateModal() {
      this.updateModalVisible = false
      this.updateForm = { imageId: '', file: null, preview: null }
    },
    handleUpdateFileSelect(event) {
      const file = event.target.files[0]
      if (file) {
        this.updateForm.file = file
        const reader = new FileReader()
        reader.onload = (e) => {
          this.updateForm.preview = e.target.result
        }
        reader.readAsDataURL(file)
      }
    },
    async handleUpdateImage() {
      try {
        if (!this.updateForm.file) {

          await this.updateImage({
            imageId: this.updateForm.imageId,
            imageBytes: []
          })
          this.showSuccess('Изображение успешно изменено')
          this.closeUpdateModal()
          return
        }
        
        const reader = new FileReader()
        reader.onload = async (e) => {
          const arrayBuffer = e.target.result
          const byteArray = new Uint8Array(arrayBuffer)
          await this.updateImage({
            imageId: this.updateForm.imageId,
            imageBytes: Array.from(byteArray)
          })
          this.showSuccess('Изображение успешно изменено')
          this.closeUpdateModal()
        }
        reader.readAsArrayBuffer(this.updateForm.file)
      } catch (error) {
        this.showError(error.message)
      }
    },


    openDeleteModal() {
      this.deleteModalVisible = true
    },
    closeDeleteModal() {
      this.deleteModalVisible = false
      this.deleteForm = { imageId: '' }
    },
    async handleDeleteImage() {
      try {
        await this.deleteImage(this.deleteForm.imageId)
        this.closeDeleteModal()
      } catch (error) {
        this.showError(error.message)
      }
    },


    openGetByProductModal() {
      this.getByProductModalVisible = true
    },
    closeGetByProductModal() {
      this.getByProductModalVisible = false
      this.getByProductForm = { productId: '' }
      this.foundImageByProduct = null
    },
    async handleGetImageByProduct() {
      try {
        const image = await this.fetchImageByProductId(this.getByProductForm.productId)
        const byteArray = new Uint8Array(image.image)
        const base64 = btoa(String.fromCharCode.apply(null, byteArray))
        this.foundImageByProduct = `data:image/jpeg;base64,${base64}`
        this.showSuccess('Изображение найдено')
      } catch (error) {
        this.showError(error.message)
        this.foundImageByProduct = null
      }
    },


    openGetByIdModal() {
      this.getByIdModalVisible = true
    },
    closeGetByIdModal() {
      this.getByIdModalVisible = false
      this.getByIdForm = { imageId: '' }
      this.foundImageById = null
    },
    async handleGetImageById() {
      try {
        const image = await this.fetchImageById(this.getByIdForm.imageId)
        const byteArray = new Uint8Array(image.image)
        const base64 = btoa(String.fromCharCode.apply(null, byteArray))
        this.foundImageById = `data:image/jpeg;base64,${base64}`
        this.showSuccess('Изображение найдено')
      } catch (error) {
        this.showError(error.message)
        this.foundImageById = null
      }
    },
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

.image-preview, .image-result {
  margin-top: 16px;
  padding: 12px;
  background: var(--gray-50);
  border-radius: var(--border-radius);
  text-align: center;
}

.image-preview h4, .image-result h4 {
  margin: 0 0 8px 0;
  color: var(--primary-black);
}

.image-preview img, .image-result img {
  max-width: 100%;
  max-height: 200px;
  border-radius: var(--border-radius);
}
</style>
