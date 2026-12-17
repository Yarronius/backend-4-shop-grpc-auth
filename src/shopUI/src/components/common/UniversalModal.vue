<template>
  <teleport to="body">
    <transition name="modal">
      <div v-if="visible" class="modal-overlay" @click="handleOverlayClick">
        <div 
          class="modal-container" 
          :class="containerClasses"
          @click.stop
          role="dialog"
          :aria-labelledby="titleId"
          :aria-describedby="contentId"
        >
          
          <header v-if="title || $slots.header" class="modal-header">
            <div class="modal-title">
              <slot name="header">
                <h3 :id="titleId">{{ title }}</h3>
              </slot>
            </div>
            <button 
              v-if="closable"
              @click="$emit('close')"
              class="modal-close"
              type="button"
              :title="closeButtonText"
            >
              ✕
            </button>
          </header>

          
          <main class="modal-content" :id="contentId">
            <slot></slot>
          </main>

          
          <footer v-if="$slots.footer || showDefaultFooter" class="modal-footer">
            <slot name="footer">
              <div class="modal-actions" v-if="showDefaultFooter">
                <ActionButton
                  v-if="showCancelButton"
                  variant="secondary"
                  outline
                  @click="$emit('cancel')"
                  :disabled="loading"
                >
                  {{ cancelButtonText }}
                </ActionButton>
                <ActionButton
                  v-if="showConfirmButton"
                  :variant="confirmButtonVariant"
                  :loading="loading"
                  @click="$emit('confirm')"
                >
                  {{ confirmButtonText }}
                </ActionButton>
              </div>
            </slot>
          </footer>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script>
import ActionButton from './ActionButton.vue'

export default {
  name: 'UniversalModal',
  components: {
    ActionButton
  },
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: null
    },
    size: {
      type: String,
      default: 'medium',
      validator: (value) => ['small', 'medium', 'large', 'full'].includes(value)
    },
    closable: {
      type: Boolean,
      default: true
    },
    closeOnOverlay: {
      type: Boolean,
      default: true
    },
    loading: {
      type: Boolean,
      default: false
    },
    showDefaultFooter: {
      type: Boolean,
      default: false
    },
    showCancelButton: {
      type: Boolean,
      default: true
    },
    showConfirmButton: {
      type: Boolean,
      default: true
    },
    cancelButtonText: {
      type: String,
      default: 'Отмена'
    },
    confirmButtonText: {
      type: String,
      default: 'ОК'
    },
    confirmButtonVariant: {
      type: String,
      default: 'primary'
    },
    closeButtonText: {
      type: String,
      default: 'Закрыть'
    }
  },
  computed: {
    containerClasses() {
      return {
        [`modal-container--${this.size}`]: true,
        'modal-container--loading': this.loading
      }
    },
    titleId() {
      return `modal-title-${this.$.uid}`
    },
    contentId() {
      return `modal-content-${this.$.uid}`
    }
  },
  methods: {
    handleOverlayClick() {
      if (this.closeOnOverlay && this.closable && !this.loading) {
        this.$emit('close')
      }
    },
    handleEscapeKey(event) {
      if (event.key === 'Escape' && this.closable && !this.loading) {
        this.$emit('close')
      }
    }
  },
  mounted() {
    document.addEventListener('keydown', this.handleEscapeKey)
  },
  beforeUnmount() {
    document.removeEventListener('keydown', this.handleEscapeKey)
  },
  watch: {
    visible(newValue) {
      if (newValue) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
    }
  },
  emits: ['close', 'cancel', 'confirm']
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;
}

.modal-container {
  background: white;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  max-height: calc(100vh - 32px);
  width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.modal-container--small {
  max-width: 400px;
}

.modal-container--medium {
  max-width: 600px;
}

.modal-container--large {
  max-width: 900px;
}

.modal-container--full {
  max-width: calc(100vw - 32px);
  max-height: calc(100vh - 32px);
}

.modal-header {
  padding: 20px 24px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.modal-title h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #111827;
}

.modal-close {
  background: none;
  border: none;
  font-size: 18px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s ease;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-close:hover {
  background: #f3f4f6;
  color: #374151;
}

.modal-content {
  padding: 24px;
  flex: 1;
  overflow-y: auto;
}

.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid #e5e7eb;
  flex-shrink: 0;
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

.modal-container--loading {
  pointer-events: none;
  opacity: 0.8;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition: transform 0.3s ease;
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  transform: scale(0.95) translateY(-10px);
}

@media (max-width: 768px) {
  .modal-overlay {
    padding: 8px;
  }
  
  .modal-container {
    border-radius: 8px;
  }
  
  .modal-header,
  .modal-content {
    padding: 16px;
  }
  
  .modal-footer {
    padding: 12px 16px;
  }
  
  .modal-actions {
    flex-direction: column-reverse;
  }
}
</style>
