<template>
  <form @submit.prevent="handleSubmit" class="login-form">
    <div class="login-form__field">
      <label for="email" class="login-form__label">Email</label>
      <input
        id="email"
        v-model="form.email"
        type="email"
        required
        class="login-form__input"
        :class="{ 'login-form__input--error': errors.email }"
        placeholder="Введите ваш email"
      />
      <span v-if="errors.email" class="login-form__error">{{ errors.email }}</span>
    </div>

    <div class="login-form__field">
      <label for="password" class="login-form__label">Пароль</label>
      <input
        id="password"
        v-model="form.password"
        type="password"
        required
        class="login-form__input"
        :class="{ 'login-form__input--error': errors.password }"
        placeholder="Введите ваш пароль"
      />
      <span v-if="errors.password" class="login-form__error">{{ errors.password }}</span>
    </div>

    <div v-if="error" class="login-form__general-error">
      {{ error }}
    </div>

    <div class="login-form__actions">
      <BaseButton
        type="submit"
        variant="primary"
        :loading="loading"
        :disabled="loading"
        class="login-form__submit"
      >
        {{ loading ? 'Вход...' : 'Войти' }}
      </BaseButton>
    </div>

    <div class="login-form__links">
      <button 
        type="button"
        @click="$emit('switch-to-register')"
        class="login-form__link"
      >
        Нет аккаунта? Зарегистрироваться
      </button>
      <button 
        type="button"
        @click="$emit('switch-to-reset')"
        class="login-form__link"
      >
        Забыли пароль?
      </button>
    </div>
  </form>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import BaseButton from '../common/BaseButton.vue'

export default {
  name: 'LoginForm',
  
  components: {
    BaseButton
  },
  
  emits: ['success', 'switch-to-register', 'switch-to-reset'],
  
  data() {
    return {
      form: {
        email: '',
        password: ''
      },
      errors: {}
    }
  },
  
  computed: {
    ...mapGetters('auth', ['loading', 'error'])
  },
  
  methods: {
    ...mapActions('auth', ['login']),
    
    validateForm() {
      this.errors = {}
      
      if (!this.form.email) {
        this.errors.email = 'Email обязателен'
      } else if (!/\S+@\S+\.\S+/.test(this.form.email)) {
        this.errors.email = 'Неверный формат email'
      }
      
      if (!this.form.password) {
        this.errors.password = 'Пароль обязателен'
      } else if (this.form.password.length < 6) {
        this.errors.password = 'Пароль должен быть не менее 6 символов'
      }
      
      return Object.keys(this.errors).length === 0
    },
    
    async handleSubmit() {
      if (!this.validateForm()) {
        return
      }
      
      try {
        await this.login({
          email: this.form.email,
          password: this.form.password
        })
        
        this.$emit('success')
      } catch (error) {

        console.error('Login error:', error)
      }
    }
  }
}
</script>

<style scoped>
.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.login-form__field {
  display: flex;
  flex-direction: column;
}

.login-form__label {
  margin-bottom: 8px;
  font-weight: 600;
  color: #2c3e50;
  font-size: 14px;
}

.login-form__input {
  padding: 12px 16px;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
  outline: none;
}

.login-form__input:focus {
  border-color: #3498db;
}

.login-form__input--error {
  border-color: #e74c3c;
}

.login-form__error {
  margin-top: 4px;
  color: #e74c3c;
  font-size: 12px;
}

.login-form__general-error {
  padding: 12px;
  background-color: #fee;
  border: 1px solid #e74c3c;
  border-radius: 8px;
  color: #e74c3c;
  font-size: 14px;
  text-align: center;
}

.login-form__actions {
  margin-top: 10px;
}

.login-form__submit {
  width: 100%;
  padding: 14px;
  font-size: 16px;
  font-weight: 600;
}

.login-form__links {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 10px;
}

.login-form__link {
  background: none;
  border: none;
  color: #3498db;
  cursor: pointer;
  font-size: 14px;
  text-decoration: underline;
  padding: 4px 0;
}

.login-form__link:hover {
  color: #2980b9;
}
</style>
