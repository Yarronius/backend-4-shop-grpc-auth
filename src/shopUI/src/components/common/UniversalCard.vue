<template>
  <div class="card" :class="cardClasses" @click="$emit('click', item)">
    <div class="card__image" v-if="showImage">
      <img 
        v-if="imageData" 
        :src="imageData" 
        :alt="displayName"
        class="card__img"
      />
      <div v-else class="card__placeholder">{{ imageIcon }}</div>
    </div>
    
    <div class="card__content">
      <div class="card__id" 
           :title="`${item.id} (нажмите чтобы скопировать)`"
           @click.stop="copyToClipboard(item.id)"
      >
        ID: {{ shortId(item.id) }}
      </div>
      
      <h3 class="card__name">{{ displayName }}</h3>
      
      <div class="card__main-fields">
        <template v-if="type === 'product'">
          <div class="card__category">{{ item.category }}</div>
          <div class="card__price">{{ formatPrice(item.price) }}</div>
          <div class="card__stock" :class="stockClass">
            {{ stockText }}
          </div>
        </template>
        
        
        <template v-if="type === 'supplier'">
          <div class="card__contact" v-if="item.phone_number">
            📞 {{ item.phone_number }}
          </div>
          <div class="card__contact" v-else>
            � Телефон не указан
          </div>
        </template>
        
        
        <template v-if="type === 'client'">
          <div class="card__client-info">
            <div class="card__gender">{{ item.gender === 'male' ? '👨 Мужчина' : '👩 Женщина' }}</div>
            <div class="card__birthday" v-if="item.birthday">
              🎂 {{ formatDate(item.birthday) }}
            </div>
            <div class="card__registration" v-if="item.registrationDate">
              📅 {{ formatDate(item.registrationDate) }}
            </div>
          </div>
        </template>
      </div>
      
      
      <div v-if="hasAddress" class="card__address">
        <div v-if="hasFullAddress" class="address-content">
          <div v-if="item.address.country" class="address-line">
            🌍 {{ item.address.country }}
          </div>
          <div v-if="item.address.city" class="address-line">
            🏙️ {{ item.address.city }}
          </div>
          <div v-if="item.address.street" class="address-line">
            🏠 {{ item.address.street }}
          </div>
        </div>
        <div v-else class="address-line address-line--empty">
          📍 Адрес не указан
        </div>
      </div>
      
      
      <div class="card__details">
        
        <template v-if="type === 'product'">
          <div class="card__detail">
            <span class="label">Поставщик:</span>
            <span class="value clickable" 
                  :title="`${item.supplier_id} (нажмите чтобы скопировать)`"
                  @click.stop="copyToClipboard(item.supplier_id)"
            >
              {{ shortId(item.supplier_id) }}
            </span>
          </div>
          <div class="card__detail">
            <span class="label">Изображение:</span>
            <span class="value" 
                  :class="{ clickable: item.image_id }"
                  :title="item.image_id ? `${item.image_id} (нажмите чтобы скопировать)` : 'Нет изображения'"
                  @click.stop="item.image_id && copyToClipboard(item.image_id)"
            >
              {{ item.image_id ? shortId(item.image_id) : 'Нет' }}
            </span>
          </div>
        </template>
        
        
        <div v-if="item.last_update_date" class="card__detail">
          <span class="label">Обновлено:</span>
          <span class="value">{{ formatDate(item.last_update_date) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'UniversalCard',
  props: {
    item: {
      type: Object,
      required: true
    },
    type: {
      type: String,
      required: true,
      validator: (value) => ['product', 'supplier', 'client'].includes(value)
    }
  },
  data() {
    return {
      imageData: null
    }
  },
  computed: {
    displayName() {
      if (this.type === 'client') {
        return `${this.item.client_name} ${this.item.client_surname}`
      }
      return this.item.name
    },
    
    showImage() {
      return this.type === 'product'
    },
    
    imageIcon() {
      const icons = {
        product: '📦',
        supplier: '🏢', 
        client: '�'
      }
      return icons[this.type] || '📄'
    },
    
    cardClasses() {
      return {
        'card--no-image': !this.showImage,
        [`card--${this.type}`]: true
      }
    },
    
    hasAddress() {
      return ['supplier', 'client'].includes(this.type)
    },
    
    hasFullAddress() {
      return this.item.address && (
        this.item.address.country || 
        this.item.address.city || 
        this.item.address.street
      )
    },
    
    stockClass() {
      if (this.type !== 'product') return ''
      if (this.item.available_stock === 0) return 'card__stock--out'
      if (this.item.available_stock < 10) return 'card__stock--low'
      return 'card__stock--normal'
    },
    
    stockText() {
      if (this.type !== 'product') return ''
      const qty = this.item.available_stock
      if (qty === undefined || qty === null) return 'Количество не указано'
      if (qty === 0) return 'Нет в наличии'
      if (qty < 10) return `Мало (${qty})`
      return `В наличии (${qty})`
    }
  },
  async mounted() {
    if (this.type === 'product' && this.item.image_id) {
      await this.loadImage()
    }
  },
  methods: {
    ...mapActions('notifications', ['showSuccess']),
    ...mapActions('images', ['fetchImageByProductId']),
    
    async loadImage() {
      try {
        const image = await this.fetchImageByProductId(this.item.id)
        const byteArray = new Uint8Array(image.image)
        
        let binary = ''
        const chunkSize = 8192
        for (let i = 0; i < byteArray.length; i += chunkSize) {
          const chunk = byteArray.slice(i, i + chunkSize)
          binary += String.fromCharCode.apply(null, chunk)
        }
        const base64 = btoa(binary)
        
        let mimeType = 'image/jpeg'
        if (byteArray[0] === 0x89 && byteArray[1] === 0x50 && byteArray[2] === 0x4E && byteArray[3] === 0x47) {
          mimeType = 'image/png'
        } else if (byteArray[0] === 0xFF && byteArray[1] === 0xD8 && byteArray[2] === 0xFF) {
          mimeType = 'image/jpeg'
        }
        
        this.imageData = `data:${mimeType};base64,${base64}`
      } catch (error) {
        console.error('Error loading image:', error)
        this.imageData = null
      }
    },
    
    formatPrice(price) {
      if (this.type !== 'product') return ''
      return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB'
      }).format(price)
    },
    
    shortId(id) {
      if (!id) return 'N/A'
      const str = id.toString()
      if (str.length <= 20) return str
      return str.substring(0, 8) + '...' + str.substring(str.length - 8)
    },
    
    formatDate(dateString) {
      if (!dateString) return 'N/A'
      const date = new Date(dateString)
      return date.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      })
    },
    
    formatAddress(address) {
      if (!address) return 'Адрес не указан'
      const parts = []
      if (address.country) parts.push(address.country)
      if (address.city) parts.push(address.city)
      if (address.street) parts.push(address.street)
      return parts.length > 0 ? parts.join(', ') : 'Адрес не указан'
    },
    
    async copyToClipboard(text) {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text)
        this.showSuccess(`ID скопирован: ${this.shortId(text)}`)
      } else {
        const textArea = document.createElement('textarea')
        textArea.value = text
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
        this.showSuccess(`ID скопирован: ${this.shortId(text)}`)
      }
    }
  },
  emits: ['click']
}
</script>

<style scoped>
.card {
  border: 1px solid var(--gray-200, #e5e7eb);
  border-radius: var(--border-radius, 8px);
  background: var(--primary-white, #ffffff);
  overflow: hidden;
  transition: all 0.2s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: var(--gray-400, #9ca3af);
  transform: translateY(-1px);
}

.card--product {
  min-height: 400px;
}

.card--supplier,
.card--client {
  min-height: 320px;
}

.card--no-image {
  min-height: 300px;
}

.card__image {
  height: 160px;
  background: var(--gray-100, #f3f4f6);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s ease;
}

.card:hover .card__img {
  transform: scale(1.02);
}

.card__placeholder {
  font-size: 40px;
  opacity: 0.4;
}

.card__content {
  padding: 16px;
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.card__id {
  font-size: 10px;
  color: var(--gray-400, #9ca3af);
  font-family: monospace;
  word-break: break-all;
  line-height: 1.2;
  cursor: pointer;
  transition: all 0.2s ease;
  padding: 4px 6px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.03);
  align-self: flex-start;
}

.card__id:hover {
  color: var(--primary-blue, #3b82f6);
  background: rgba(59, 130, 246, 0.1);
}

.card__name {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--primary-black, #111827);
  line-height: 1.3;
  word-wrap: break-word;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card__main-fields {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card__category {
  font-size: 12px;
  color: var(--gray-500, #6b7280);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 500;
}

.card__price {
  font-size: 18px;
  font-weight: bold;
  color: var(--primary-black, #111827);
}

.card__stock {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
  align-self: flex-start;
}

.card__stock--normal {
  background: #dcfce7;
  color: #166534;
}

.card__stock--low {
  background: #fef3c7;
  color: #92400e;
}

.card__stock--out {
  background: #fee2e2;
  color: #991b1b;
}

.card__contact {
  font-size: 14px;
  color: var(--gray-600, #4b5563);
  font-weight: 500;
}

.card__client-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.card__gender,
.card__birthday,
.card__registration {
  font-size: 13px;
  color: var(--gray-600, #4b5563);
}

.card__address {
  padding: 10px;
  background: var(--gray-50, #f9fafb);
  border-radius: 6px;
  border-left: 3px solid var(--primary-blue, #3b82f6);
}

.address-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.address-line {
  font-size: 12px;
  color: var(--gray-700, #374151);
  line-height: 1.4;
  display: flex;
  align-items: center;
  gap: 6px;
  word-wrap: break-word;
}

.address-line--empty {
  font-style: italic;
  color: var(--gray-500, #6b7280);
}

.card__details {
  margin-top: auto;
  border-top: 1px solid var(--gray-200, #e5e7eb);
  padding-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.card__detail {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  line-height: 1.3;
}

.card__detail .label {
  color: var(--gray-500, #6b7280);
  font-weight: 500;
  flex-shrink: 0;
}

.card__detail .value {
  color: var(--gray-700, #374151);
  font-family: monospace;
  font-size: 10px;
  max-width: 65%;
  text-align: right;
  word-break: break-all;
  transition: all 0.2s ease;
  padding: 2px 4px;
  border-radius: 3px;
}

.card__detail .value.clickable {
  cursor: pointer;
  background: rgba(0, 0, 0, 0.03);
}

.card__detail .value.clickable:hover {
  color: var(--primary-blue, #3b82f6);
  background: rgba(59, 130, 246, 0.1);
}
</style>
