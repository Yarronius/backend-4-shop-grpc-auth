<template>
  <form @submit.prevent="handleSubmit" class="reset-form">
    <div class="reset-form__description">
      <p>Введите ваш email адрес и мы отправим вам новый пароль.</p>
    </div>

    <div class="reset-form__field">
      <label for="email" class="reset-form__label">Email</label>
      <input
        id="email"
        v-model="form.email"
        type="email"
        required
        class="reset-form__input"
        :class="{ 'reset-form__input--error': errors.email }"
        placeholder="Введите ваш email"
      />
      <span v-if="errors.email" class="reset-form__error">{{ errors.email }}</span>
    </div>

    <div v-if="error" class="reset-form__general-error">
      {{ error }}
    </div>

    <div class="reset-form__actions">
      <BaseButton
        type="submit"
        variant="primary"
        :loading="loading"
        :disabled="loading"
        class="reset-form__submit"
      >
        {{ loading ? 'Отправка...' : 'Восстановить пароль' }}
      </BaseButton>
    </div>

    <div class="reset-form__links">
      <button 
        type="button"
        @click="$emit('switch-to-login')"
        class="reset-form__link"
      >
        ← Вернуться к входу
      </button>
    </div>
  </form>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import BaseButton from '../common/BaseButton.vue'

export default {
  name: 'ResetPasswordForm',
  
  components: {
    BaseButton
  },
  
  emits: ['success', 'switch-to-login'],
  
  data() {
    return {
      form: {
        email: ''
      },
      errors: {}
    }
  },
  
  computed: {
    ...mapGetters('auth', ['loading', 'error'])
  },
  
  methods: {
    ...mapActions('auth', ['resetPassword']),
    
    validateForm() {
      this.errors = {}
      
      if (!this.form.email) {
        this.errors.email = 'Email обязателен'
      } else if (!/\S+@\S+\.\S+/.test(this.form.email)) {
        this.errors.email = 'Неверный формат email'
      }
      
      return Object.keys(this.errors).length === 0
    },
    
    async handleSubmit() {
      if (!this.validateForm()) {
        return
      }
      
      try {
        await this.resetPassword(this.form.email)
        this.$emit('success')
      } catch (error) {

        console.error('Reset password error:', error)
      }
    }
  }
}
</script>

<style scoped>
.reset-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.reset-form__description {
  text-align: center;
  color: #7f8c8d;
  font-size: 14px;
  line-height: 1.5;
}

.reset-form__description p {
  margin: 0;
}

.reset-form__field {
  display: flex;
  flex-direction: column;
}

.reset-form__label {
  margin-bottom: 8px;
  font-weight: 600;
  color: #2c3e50;
  font-size: 14px;
}

.reset-form__input {
  padding: 12px 16px;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
  outline: none;
}

.reset-form__input:focus {
  border-color: #3498db;
}

.reset-form__input--error {
  border-color: #e74c3c;
}

.reset-form__error {
  margin-top: 4px;
  color: #e74c3c;
  font-size: 12px;
}

.reset-form__general-error {
  padding: 12px;
  background-color: #fee;
  border: 1px solid #e74c3c;
  border-radius: 8px;
  color: #e74c3c;
  font-size: 14px;
  text-align: center;
}

.reset-form__actions {
  margin-top: 10px;
}

.reset-form__submit {
  width: 100%;
  padding: 14px;
  font-size: 16px;
  font-weight: 600;
}

.reset-form__links {
  text-align: center;
  margin-top: 10px;
}

.reset-form__link {
  background: none;
  border: none;
  color: #3498db;
  cursor: pointer;
  font-size: 14px;
  text-decoration: underline;
  padding: 4px 0;
}

.reset-form__link:hover {
  color: #2980b9;
}
</style>
