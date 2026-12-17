<template>
  <div class="skeleton-grid">
    <SkeletonCard 
      v-for="n in count" 
      :key="n"
      :type="type"
    />
  </div>
</template>

<script>
import SkeletonCard from './SkeletonCard.vue'

export default {
  name: 'SkeletonGrid',
  components: {
    SkeletonCard
  },
  props: {
    count: {
      type: Number,
      default: 12
    },
    type: {
      type: String,
      default: 'product',
      validator: (value) => ['product', 'supplier', 'client'].includes(value)
    }
  }
}
</script>

<style scoped>
.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
  min-height: calc(100vh - 120px);
}

@media (max-width: 768px) {
  .skeleton-grid {
    grid-template-columns: 1fr;
    min-height: calc(100vh - 80px);
  }
}
</style>
