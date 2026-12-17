<template>
  <div class="skeleton-card" :class="cardClasses">
    
    <div v-if="showImage" class="skeleton-image"></div>
    
    <div class="skeleton-content">
      
      <div class="skeleton-line skeleton-line--id"></div>
      
      
      <div class="skeleton-line skeleton-line--title"></div>
      
      
      <div class="skeleton-main-fields">
        
        <template v-if="type === 'product'">
          <div class="skeleton-line skeleton-line--category"></div>
          <div class="skeleton-line skeleton-line--price"></div>
          <div class="skeleton-line skeleton-line--stock"></div>
        </template>
        
        
        <template v-if="type === 'supplier'">
          <div class="skeleton-line skeleton-line--contact"></div>
        </template>
        
        
        <template v-if="type === 'client'">
          <div class="skeleton-line skeleton-line--info"></div>
          <div class="skeleton-line skeleton-line--info"></div>
          <div class="skeleton-line skeleton-line--info"></div>
        </template>
      </div>
      
      
      <div v-if="hasAddress" class="skeleton-address">
        <div class="skeleton-line skeleton-line--address"></div>
        <div class="skeleton-line skeleton-line--address"></div>
        <div class="skeleton-line skeleton-line--address"></div>
      </div>
      
      
      <div class="skeleton-details">
        <div class="skeleton-detail" v-for="n in detailsCount" :key="n">
          <div class="skeleton-line skeleton-line--detail-label"></div>
          <div class="skeleton-line skeleton-line--detail-value"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SkeletonCard',
  props: {
    type: {
      type: String,
      default: 'product',
      validator: (value) => ['product', 'supplier', 'client'].includes(value)
    }
  },
  computed: {
    showImage() {
      return this.type === 'product'
    },
    
    hasAddress() {
      return ['supplier', 'client'].includes(this.type)
    },
    
    cardClasses() {
      return {
        'skeleton-card--no-image': !this.showImage,
        [`skeleton-card--${this.type}`]: true
      }
    },
    
    detailsCount() {
      
      return this.type === 'product' ? 3 : 1
    }
  }
}
</script>

<style scoped>
.skeleton-card {
  border: 1px solid var(--gray-200, #e5e7eb);
  border-radius: var(--border-radius, 8px);
  background: var(--primary-white, #ffffff);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.skeleton-card--product {
  min-height: 400px;
}

.skeleton-card--supplier,
.skeleton-card--client {
  min-height: 320px;
}

.skeleton-card--no-image {
  min-height: 300px;
}

.skeleton-image {
  height: 160px;
  background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  flex-shrink: 0;
}

.skeleton-content {
  padding: 16px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.skeleton-line {
  background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 4px;
}

.skeleton-main-fields {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.skeleton-address {
  padding: 10px;
  background: #f9fafb;
  border-radius: 6px;
  border-left: 3px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.skeleton-line--id {
  height: 12px;
  width: 60%;
}

.skeleton-line--title {
  height: 20px;
  width: 90%;
}

.skeleton-line--category {
  height: 14px;
  width: 50%;
}

.skeleton-line--price {
  height: 22px;
  width: 40%;
}

.skeleton-line--stock {
  height: 16px;
  width: 35%;
}

.skeleton-line--contact {
  height: 16px;
  width: 70%;
}

.skeleton-line--info {
  height: 14px;
  width: 60%;
}

.skeleton-line--address {
  height: 12px;
  width: 80%;
}

.skeleton-details {
  border-top: 1px solid var(--gray-200, #e5e7eb);
  padding-top: 10px;
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.skeleton-detail {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.skeleton-line--detail-label {
  height: 12px;
  width: 30%;
}

.skeleton-line--detail-value {
  height: 12px;
  width: 25%;
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}
</style>
