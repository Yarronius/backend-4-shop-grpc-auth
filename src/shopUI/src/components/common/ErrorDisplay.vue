<template>
  <div v-if="visible" class="error-overlay" @click="close">
    <div class="error-modal" @click.stop>
      <div class="error-header">
        <h3>Ошибка</h3>
        <button class="error-close" @click="close">&times;</button>
      </div>
      <div class="error-body">
        <p>{{ message }}</p>
      </div>
      <div class="error-footer">
        <button class="error-button" @click="close">ОК</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ErrorDisplay',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    message: {
      type: String,
      default: ''
    }
  },
  emits: ['close'],
  methods: {
    close() {
      this.$emit('close')
    }
  }
}
</script>

<style scoped>
.error-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.error-modal {
  background: white;
  border-radius: 8px;
  min-width: 400px;
  max-width: 600px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.error-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
  background: #fee2e2;
  border-radius: 8px 8px 0 0;
}

.error-header h3 {
  margin: 0;
  color: #dc2626;
  font-size: 18px;
  font-weight: 600;
}

.error-close {
  background: none;
  border: none;
  font-size: 24px;
  color: #dc2626;
  cursor: pointer;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.error-close:hover {
  background: rgba(220, 38, 38, 0.1);
  border-radius: 4px;
}

.error-body {
  padding: 20px;
}

.error-body p {
  margin: 0;
  color: #374151;
  line-height: 1.5;
}

.error-footer {
  padding: 16px 20px;
  border-top: 1px solid #e5e7eb;
  display: flex;
  justify-content: flex-end;
}

.error-button {
  background: #dc2626;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  min-width: 80px;
}

.error-button:hover {
  background: #b91c1c;
}

.error-button:active {
  background: #991b1b;
}
</style>
