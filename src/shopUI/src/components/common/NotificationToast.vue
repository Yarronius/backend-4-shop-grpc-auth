<template>
  <transition name="toast" appear>
    <div v-if="visible" class="toast" :class="`toast--${type}`">
      <div class="toast__content">
        <div class="toast__icon">
          <span v-if="type === 'error'">⚠️</span>
          <span v-else-if="type === 'success'">✅</span>
          <span v-else-if="type === 'warning'">⚠️</span>
          <span v-else>ℹ️</span>
        </div>
        <div class="toast__message">
          {{ message }}
        </div>
        <button @click="close" class="toast__close">
          ✕
        </button>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'NotificationToast',
  props: {
    message: {
      type: String,
      required: true
    },
    type: {
      type: String,
      default: 'info',
      validator: (value) => ['success', 'error', 'warning', 'info'].includes(value)
    },
    duration: {
      type: Number,
      default: 5000
    },
    visible: {
      type: Boolean,
      default: true
    }
  },
  mounted() {
    if (this.duration > 0) {
      setTimeout(() => {
        this.close()
      }, this.duration)
    }
  },
  methods: {
    close() {
      this.$emit('close')
    }
  },
  emits: ['close']
}
</script>

<style scoped>
.toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  min-width: 300px;
  max-width: 400px;
  background: var(--primary-white);
  border-radius: var(--border-radius);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border-left: 4px solid var(--gray-400);
  z-index: 1000;
}

.toast--error {
  border-left-color: #dc3545;
}

.toast--success {
  border-left-color: #28a745;
}

.toast--warning {
  border-left-color: #ffc107;
}

.toast--info {
  border-left-color: #17a2b8;
}

.toast__content {
  display: flex;
  align-items: flex-start;
  padding: 16px;
  gap: 12px;
}

.toast__icon {
  font-size: 18px;
  flex-shrink: 0;
  margin-top: 2px;
}

.toast__message {
  flex: 1;
  font-size: 14px;
  line-height: 1.4;
  color: var(--gray-700);
}

.toast__close {
  background: none;
  border: none;
  font-size: 16px;
  color: var(--gray-400);
  cursor: pointer;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.toast__close:hover {
  background: var(--gray-100);
  color: var(--gray-600);
}


.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.toast-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

@media (max-width: 768px) {
  .toast {
    bottom: 10px;
    right: 10px;
    left: 10px;
    min-width: auto;
    max-width: none;
  }
}
</style>
