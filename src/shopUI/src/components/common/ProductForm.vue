<template>
  <form @submit.prevent="handleSubmit" class="product-form">
    <div class="form-group">
      <label class="form-label">Название</label>
      <input 
        v-model="formData.name"
        type="text" 
        class="form-input"
        placeholder="Введите название продукта"
      />
    </div>
    
    <div class="form-group">
      <label class="form-label">Категория</label>
      <input 
        v-model="formData.category"
        type="text" 
        class="form-input"
        placeholder="Введите категорию"
      />
    </div>
    
    <div class="form-group">
      <label class="form-label">Цена</label>
      <input 
        v-model.number="formData.price"
        type="number" 
        step="0.01"
        min="0"
        class="form-input"
        placeholder="0.00"
      />
    </div>
    
    <div class="form-group">
      <label class="form-label">Количество на складе</label>
      <input 
        v-model.number="formData.available_stock"
        type="number" 
        min="0"
        class="form-input"
        placeholder="0"
      />
    </div>
    
    <div class="form-group">
      <label class="form-label">ID поставщика</label>
      <input 
        v-model="formData.supplier_id"
        type="text" 
        class="form-input"
        placeholder="UUID поставщика"
      />
    </div>
    
    <div class="form-group">
      <label class="form-label">Изображение</label>
      <input 
        type="file"
        @change="handleImageChange"
        class="form-input"
        accept="image/*"
        placeholder="Выберите изображение (необязательно)"
      />
      <div v-if="imagePreview" class="image-preview">
        <img :src="imagePreview" alt="Предпросмотр" class="preview-img" />
        <button type="button" @click="removeImage" class="remove-image">×</button>
      </div>
    </div>
  </form>
</template>

<script>
export default {
  name: 'ProductForm',
  props: {
    product: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      formData: {
        name: '',
        category: '',
        price: 0,
        available_stock: 0,
        supplier_id: '',
        image: null // Изменили с image_id на image (байты)
      },
      imagePreview: null // Для предпросмотра изображения
    }
  },
  watch: {
    product: {
      immediate: true,
      handler(newProduct) {
        if (newProduct && Object.keys(newProduct).length > 0) {
          this.formData = { ...newProduct }
        } else {
          this.resetForm()
        }
      }
    }
  },
  methods: {
    async handleImageChange(event) {
      const file = event.target.files[0]
      if (file) {

        const reader = new FileReader()
        reader.onload = (e) => {
          this.imagePreview = e.target.result
        }
        reader.readAsDataURL(file)
        

        const arrayBufferReader = new FileReader()
        arrayBufferReader.onload = (e) => {
          this.formData.image = Array.from(new Uint8Array(e.target.result))
        }
        arrayBufferReader.readAsArrayBuffer(file)
      }
    },
    
    removeImage() {
      this.formData.image = null
      this.imagePreview = null
    },
    
    handleSubmit() {
      const data = { ...this.formData }
      

      if (!data.supplier_id) delete data.supplier_id
      if (!data.image || data.image.length === 0) delete data.image
      
      this.$emit('submit', data)
    },
    
    submit() {
      this.handleSubmit()
    },
    
    resetForm() {
      this.formData = {
        name: '',
        category: '',
        price: 0,
        available_stock: 0,
        supplier_id: '',
        image: null
      }
      this.imagePreview = null
    },
    
    getFormData() {
      return { ...this.formData }
    }
  },
  emits: ['submit']
}
</script>

<style scoped>
.product-form {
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

.form-input::placeholder {
  color: var(--gray-400);
}

.image-preview {
  margin-top: 8px;
  position: relative;
  display: inline-block;
}

.preview-img {
  max-width: 150px;
  max-height: 150px;
  border-radius: 4px;
  border: 1px solid var(--gray-300);
}

.remove-image {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: none;
  background: var(--danger-red);
  color: white;
  font-size: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.remove-image:hover {
  background: #dc2626;
}
</style>
