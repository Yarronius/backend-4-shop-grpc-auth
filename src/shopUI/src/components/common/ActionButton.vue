<template>
  <button 
    :class="buttonClasses"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
    :title="tooltip"
  >
    <span v-if="loading" class="btn__spinner">⟳</span>
    <span v-else-if="icon" class="btn__icon">{{ icon }}</span>
    <span v-if="$slots.default" class="btn__text">
      <slot></slot>
    </span>
  </button>
</template>

<script>
export default {
  name: 'ActionButton',
  props: {
    variant: {
      type: String,
      default: 'primary',
      validator: (value) => ['primary', 'secondary', 'success', 'warning', 'danger', 'info'].includes(value)
    },
    size: {
      type: String,
      default: 'medium',
      validator: (value) => ['small', 'medium', 'large'].includes(value)
    },
    icon: {
      type: String,
      default: null
    },
    disabled: {
      type: Boolean,
      default: false
    },
    loading: {
      type: Boolean,
      default: false
    },
    outline: {
      type: Boolean,
      default: false
    },
    rounded: {
      type: Boolean,
      default: false
    },
    tooltip: {
      type: String,
      default: null
    }
  },
  computed: {
    buttonClasses() {
      return {
        'btn': true,
        [`btn--${this.variant}`]: true,
        [`btn--${this.size}`]: true,
        'btn--outline': this.outline,
        'btn--rounded': this.rounded,
        'btn--icon-only': this.icon && !this.$slots.default,
        'btn--loading': this.loading,
        'btn--disabled': this.disabled
      }
    }
  },
  emits: ['click']
}
</script>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid transparent;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  white-space: nowrap;
  user-select: none;
}

.btn:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.btn--small {
  padding: 6px 12px;
  font-size: 12px;
  border-radius: 4px;
}

.btn--medium {
  padding: 8px 16px;
  font-size: 14px;
  border-radius: 6px;
}

.btn--large {
  padding: 12px 24px;
  font-size: 16px;
  border-radius: 8px;
}

.btn--icon-only {
  padding: 8px;
  aspect-ratio: 1;
}

.btn--icon-only.btn--small {
  padding: 6px;
}

.btn--icon-only.btn--large {
  padding: 12px;
}

.btn--rounded {
  border-radius: 50px;
}

.btn--primary {
  background: #3b82f6;
  color: white;
  border-color: #3b82f6;
}

.btn--primary:hover:not(:disabled) {
  background: #2563eb;
  border-color: #2563eb;
}

.btn--secondary {
  background: #6b7280;
  color: white;
  border-color: #6b7280;
}

.btn--secondary:hover:not(:disabled) {
  background: #4b5563;
  border-color: #4b5563;
}

.btn--success {
  background: #10b981;
  color: white;
  border-color: #10b981;
}

.btn--success:hover:not(:disabled) {
  background: #059669;
  border-color: #059669;
}

.btn--warning {
  background: #f59e0b;
  color: white;
  border-color: #f59e0b;
}

.btn--warning:hover:not(:disabled) {
  background: #d97706;
  border-color: #d97706;
}

.btn--danger {
  background: #ef4444;
  color: white;
  border-color: #ef4444;
}

.btn--danger:hover:not(:disabled) {
  background: #dc2626;
  border-color: #dc2626;
}

.btn--info {
  background: #06b6d4;
  color: white;
  border-color: #06b6d4;
}

.btn--info:hover:not(:disabled) {
  background: #0891b2;
  border-color: #0891b2;
}

.btn--outline {
  background: transparent;
}

.btn--outline.btn--primary {
  color: #3b82f6;
}

.btn--outline.btn--primary:hover:not(:disabled) {
  background: #3b82f6;
  color: white;
}

.btn--outline.btn--secondary {
  color: #6b7280;
}

.btn--outline.btn--secondary:hover:not(:disabled) {
  background: #6b7280;
  color: white;
}

.btn--outline.btn--success {
  color: #10b981;
}

.btn--outline.btn--success:hover:not(:disabled) {
  background: #10b981;
  color: white;
}

.btn--outline.btn--warning {
  color: #f59e0b;
}

.btn--outline.btn--warning:hover:not(:disabled) {
  background: #f59e0b;
  color: white;
}

.btn--outline.btn--danger {
  color: #ef4444;
}

.btn--outline.btn--danger:hover:not(:disabled) {
  background: #ef4444;
  color: white;
}

.btn--outline.btn--info {
  color: #06b6d4;
}

.btn--outline.btn--info:hover:not(:disabled) {
  background: #06b6d4;
  color: white;
}

.btn:disabled,
.btn--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn--loading {
  cursor: wait;
}

.btn__spinner {
  animation: spin 1s linear infinite;
}

.btn__icon {
  font-size: 1.1em;
}

.btn__text {
  white-space: nowrap;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
