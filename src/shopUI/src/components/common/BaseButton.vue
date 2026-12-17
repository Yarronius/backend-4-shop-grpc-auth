<template>
  <button 
    :class="['btn', `btn--${variant}`]"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script>
export default {
  name: 'BaseButton',
  props: {
    variant: {
      type: String,
      default: 'default',
      validator: (value) => ['default', 'primary'].includes(value)
    }
  },
  emits: ['click']
}
</script>

<style scoped>
.btn {
  padding: 8px 16px;
  border: 1px solid var(--gray-300);
  background: var(--primary-white);
  color: var(--gray-600);
  font-family: var(--font-family);
  font-size: 14px;
  border-radius: var(--border-radius);
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn:hover {
  background: var(--gray-100);
  border-color: var(--gray-400);
}

.btn--primary {
  background: var(--primary-black);
  color: var(--primary-white);
  border-color: var(--primary-black);
}

.btn--primary:hover {
  background: var(--gray-600);
}
</style>
