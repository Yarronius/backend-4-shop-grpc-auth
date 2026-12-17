<template>
  <div class="image-manager">
    <h4 class="image-manager__title">Управление изображениями</h4>
    
    <div class="image-manager__actions">
      <BaseButton 
        variant="primary" 
        @click="openUploadModal"
        class="image-manager__button"
      >
        Загрузить изображение
      </BaseButton>
      <BaseButton 
        variant="default" 
        @click="openUpdateModal"
        class="image-manager__button"
      >
        Обновить изображение
      </BaseButton>
      <BaseButton 
        variant="default" 
        @click="openViewModal"
        class="image-manager__button"
      >
        Просмотр изображения
      </BaseButton>
      <BaseButton 
        variant="default" 
        @click="openDeleteModal"
        class="image-manager__button"
      >
        Удалить изображение
      </BaseButton>
    </div>

    
    <BaseModal 
      :visible="uploadModalVisible" 
      title="Загрузить изображение для продукта"
      @close="closeUploadModal"
    >
      <div class="upload-form">
        <div class="form-group">
          <label class="form-label">ID продукта *</label>
          <input 
            v-model="uploadData.productId"
            type="text" 
            class="form-input"
            placeholder="UUID продукта"
          />
        </div>
        <div class="form-group">
          <label class="form-label">Изображение *</label>
          <input 
            ref="fileInput"
            type="file" 
            accept="image/*"
            @change="handleFileChange"
            class="form-input"
          />
          <small class="form-help">Выберите изображение (JPG, PNG, GIF)</small>
        </div>
        <div v-if="uploadData.preview" class="image-preview">
          <img :src="uploadData.preview" alt="Предпросмотр" />
        </div>
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeUploadModal">
          Отмена
        </BaseButton>
        <BaseButton variant="primary" @click="handleUploadImage" :disabled="!canUpload">
          Загрузить
        </BaseButton>
      </template>
    </BaseModal>

    
    <BaseModal 
      :visible="updateModalVisible" 
      title="Обновить изображение"
      @close="closeUpdateModal"
    >
      <div class="update-form">
        <div class="form-group">
          <label class="form-label">ID изображения *</label>
          <input 
            v-model="updateData.imageId"
            type="text" 
            class="form-input"
            placeholder="UUID изображения"
          />
        </div>
        <div class="form-group">
          <label class="form-label">Новое изображение *</label>
          <input 
            ref="updateFileInput"
            type="file" 
            accept="image/*"
            @change="handleUpdateFileChange"
            class="form-input"
          />
          <small class="form-help">Выберите новое изображение</small>
        </div>
        <div v-if="updateData.preview" class="image-preview">
          <img :src="updateData.preview" alt="Предпросмотр" />
        </div>
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeUpdateModal">
          Отмена
        </BaseButton>
        <BaseButton variant="primary" @click="handleUpdateImage" :disabled="!canUpdate">
          Обновить
        </BaseButton>
      </template>
    </BaseModal>

    
    <BaseModal 
      :visible="viewModalVisible" 
      title="Просмотр изображения"
      @close="closeViewModal"
    >
      <div class="view-form">
        <div class="form-group">
          <label class="form-label">ID продукта</label>
          <input 
            v-model="viewData.productId"
            type="text" 
            class="form-input"
            placeholder="UUID продукта"
          />
        </div>
        <BaseButton variant="primary" @click="handleViewImage" class="view-button">
          Показать изображение
        </BaseButton>
        <div v-if="viewData.imageData" class="image-display">
          <h5>Изображение продукта:</h5>
          <img :src="viewData.imageData" alt="Изображение продукта" />
          <p class="image-info">ID изображения: {{ viewData.imageId }}</p>
        </div>
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeViewModal">
          Закрыть
        </BaseButton>
      </template>
    </BaseModal>

    
    <BaseModal 
      :visible="deleteModalVisible" 
      title="Удалить изображение"
      @close="closeDeleteModal"
    >
      <div class="delete-form">
        <div class="form-group">
          <label class="form-label">ID изображения</label>
          <input 
            v-model="deleteData.imageId"
            type="text" 
            class="form-input"
            placeholder="UUID изображения"
          />
        </div>
        <p class="warning-text">
          Это действие нельзя отменить. Изображение будет удалено навсегда.
        </p>
      </div>
      <template #footer>
        <BaseButton variant="default" @click="closeDeleteModal">
          Отмена
        </BaseButton>
        <BaseButton variant="primary" @click="handleDeleteImage">
          Удалить
        </BaseButton>
      </template>
    </BaseModal>
    <ErrorDisplay />
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import BaseButton from '../common/BaseButton.vue'
import BaseModal from '../common/BaseModal.vue'
import ErrorDisplay from '../common/ErrorDisplay.vue'
import errorMixin from '../../mixins/errorMixin.js'

export default {
  name: 'ImageManager',
  mixins: [errorMixin],
  components: {
    BaseButton,
    BaseModal,
    ErrorDisplay
  },
  data() {
    return {
      uploadModalVisible: false,
      updateModalVisible: false,
      viewModalVisible: false,
      deleteModalVisible: false,
      
      uploadData: {
        productId: '',
        file: null,
        preview: null
      },
      
      updateData: {
        imageId: '',
        file: null,
        preview: null
      },
      
      viewData: {
        productId: '',
        imageData: null,
        imageId: null
      },
      
      deleteData: {
        imageId: ''
      }
    }
  },
  computed: {
    canUpload() {
      return this.uploadData.productId && this.uploadData.file
    },
    
    canUpdate() {
      return this.updateData.imageId && this.updateData.file
    }
  },
  methods: {
    ...mapActions('images', [
      'createImage',
      'updateImage',
      'fetchImageByProductId',
      'deleteImage'
    ]),
    ...mapActions('notifications', ['showSuccess']),


    openUploadModal() {
      this.uploadModalVisible = true
    },
    closeUploadModal() {
      this.uploadModalVisible = false
      this.resetUploadData()
    },
    
    openUpdateModal() {
      this.updateModalVisible = true
    },
    closeUpdateModal() {
      this.updateModalVisible = false
      this.resetUpdateData()
    },
    
    openViewModal() {
      this.viewModalVisible = true
    },
    closeViewModal() {
      this.viewModalVisible = false
      this.resetViewData()
    },
    
    openDeleteModal() {
      this.deleteModalVisible = true
    },
    closeDeleteModal() {
      this.deleteModalVisible = false
      this.resetDeleteData()
    },


    resetUploadData() {
      this.uploadData = { productId: '', file: null, preview: null }
      if (this.$refs.fileInput) {
        this.$refs.fileInput.value = ''
      }
    },
    
    resetUpdateData() {
      this.updateData = { imageId: '', file: null, preview: null }
      if (this.$refs.updateFileInput) {
        this.$refs.updateFileInput.value = ''
      }
    },
    
    resetViewData() {
      this.viewData = { productId: '', imageData: null, imageId: null }
    },
    
    resetDeleteData() {
      this.deleteData = { imageId: '' }
    },


    handleFileChange(event) {
      const file = event.target.files[0]
      if (file) {
        this.uploadData.file = file
        this.createPreview(file, 'upload')
      }
    },
    
    handleUpdateFileChange(event) {
      const file = event.target.files[0]
      if (file) {
        this.updateData.file = file
        this.createPreview(file, 'update')
      }
    },
    
    createPreview(file, type) {
      const reader = new FileReader()
      reader.onload = (e) => {
        if (type === 'upload') {
          this.uploadData.preview = e.target.result
        } else if (type === 'update') {
          this.updateData.preview = e.target.result
        }
      }
      reader.readAsDataURL(file)
    },
    

    async fileToByteArray(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => {
          const arrayBuffer = reader.result
          const byteArray = new Uint8Array(arrayBuffer)
          resolve(Array.from(byteArray))
        }
        reader.onerror = reject
        reader.readAsArrayBuffer(file)
      })
    },


    async handleUploadImage() {
      if (!this.canUpload) return
      
      try {
        const imageBytes = await this.fileToByteArray(this.uploadData.file)
        await this.createImage({
          productId: this.uploadData.productId,
          imageBytes: imageBytes
        })
        
        this.showSuccess('Изображение успешно загружено')
        this.closeUploadModal()
      } catch (error) {
        this.showError(`Ошибка загрузки: ${error.message}`)
      }
    },
    
    async handleUpdateImage() {
      if (!this.canUpdate) return
      
      try {
        const imageBytes = await this.fileToByteArray(this.updateData.file)
        await this.updateImage({
          imageId: this.updateData.imageId,
          imageBytes: imageBytes
        })
        
        this.showSuccess('Изображение успешно обновлено')
        this.closeUpdateModal()
      } catch (error) {
        this.showError(`Ошибка обновления: ${error.message}`)
      }
    },
    
    async handleViewImage() {
      if (!this.viewData.productId) return
      
      try {
        const image = await this.fetchImageByProductId(this.viewData.productId)
        
        const byteArray = new Uint8Array(image.image)
        const base64 = btoa(String.fromCharCode.apply(null, byteArray))
        this.viewData.imageData = `data:image/jpeg;base64,${base64}`
        this.viewData.imageId = image.id
        
        this.showSuccess('Изображение загружено')
      } catch (error) {
        this.showError(`Ошибка загрузки: ${error.message}`)
      }
    },
    
    async handleDeleteImage() {
      if (!this.deleteData.imageId) return
      
      try {
        await this.deleteImage(this.deleteData.imageId)
        this.showSuccess('Изображение успешно удалено')
        this.closeDeleteModal()
      } catch (error) {
        this.showError(`Ошибка удаления: ${error.message}`)
      }
    }
  }
}
</script>

<style scoped>
.image-manager {
  width: 100%;
}

.image-manager__title {
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--primary-black);
}

.image-manager__actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.image-manager__button {
  width: 100%;
  text-align: left;
}


.upload-form, .update-form, .view-form, .delete-form {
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
  font-weight: 500;
  color: var(--gray-700);
  font-size: 14px;
}

.form-input {
  padding: 8px 12px;
  border: 1px solid var(--gray-300);
  border-radius: var(--border-radius);
  font-size: 14px;
}

.form-input:focus {
  outline: none;
  border-color: var(--primary-blue);
}

.form-help {
  color: var(--gray-500);
  font-size: 12px;
}

.image-preview, .image-display {
  text-align: center;
}

.image-preview img, .image-display img {
  max-width: 100%;
  max-height: 200px;
  border-radius: var(--border-radius);
  border: 1px solid var(--gray-200);
}

.image-info {
  font-size: 12px;
  color: var(--gray-500);
  font-family: monospace;
  margin-top: 8px;
}

.view-button {
  align-self: flex-start;
}

.warning-text {
  color: #7d2d2d;
  font-size: 14px;
  font-style: italic;
  text-align: center;
  padding: 12px;
  background: #fdeaea;
  border-radius: var(--border-radius);
}
</style>
