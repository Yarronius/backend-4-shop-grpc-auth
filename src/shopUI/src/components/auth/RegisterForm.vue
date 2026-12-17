<template>
  <form @submit.prevent="handleSubmit" class="register-form">
    <div class="register-form__row">
      <div class="register-form__field">
        <label for="name" class="register-form__label">Имя</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          required
          class="register-form__input"
          :class="{ 'register-form__input--error': errors.name }"
          placeholder="Ваше имя"
        />
        <span v-if="errors.name" class="register-form__error">{{ errors.name }}</span>
      </div>

      <div class="register-form__field">
        <label for="surname" class="register-form__label">Фамилия</label>
        <input
          id="surname"
          v-model="form.surname"
          type="text"
          required
          class="register-form__input"
          :class="{ 'register-form__input--error': errors.surname }"
          placeholder="Ваша фамилия"
        />
        <span v-if="errors.surname" class="register-form__error">{{ errors.surname }}</span>
      </div>
    </div>

    <div class="register-form__field">
      <label for="email" class="register-form__label">Email</label>
      <input
        id="email"
        v-model="form.email"
        type="email"
        required
        class="register-form__input"
        :class="{ 'register-form__input--error': errors.email }"
        placeholder="Введите ваш email"
      />
      <span v-if="errors.email" class="register-form__error">{{ errors.email }}</span>
    </div>

    <div class="register-form__field">
      <label for="phone" class="register-form__label">Телефон</label>
      <input
        id="phone"
        v-model="form.phoneNumber"
        type="tel"
        required
        class="register-form__input"
        :class="{ 'register-form__input--error': errors.phoneNumber }"
        placeholder="+7 (999) 123-45-67"
      />
      <span v-if="errors.phoneNumber" class="register-form__error">{{ errors.phoneNumber }}</span>
    </div>

    <div class="register-form__field">
      <label for="password" class="register-form__label">Пароль</label>
      <input
        id="password"
        v-model="form.password"
        type="password"
        required
        class="register-form__input"
        :class="{ 'register-form__input--error': errors.password }"
        placeholder="Минимум 6 символов"
      />
      <span v-if="errors.password" class="register-form__error">{{ errors.password }}</span>
    </div>

    <div class="register-form__field">
      <label for="confirmPassword" class="register-form__label">Подтвердите пароль</label>
      <input
        id="confirmPassword"
        v-model="form.confirmPassword"
        type="password"
        required
        class="register-form__input"
        :class="{ 'register-form__input--error': errors.confirmPassword }"
        placeholder="Повторите пароль"
      />
      <span v-if="errors.confirmPassword" class="register-form__error">{{ errors.confirmPassword }}</span>
    </div>

    <div v-if="error" class="register-form__general-error">
      {{ error }}
    </div>

    <div class="register-form__actions">
      <BaseButton
        type="submit"
        variant="primary"
        :loading="loading"
        :disabled="loading"
        class="register-form__submit"
      >
        {{ loading ? 'Регистрация...' : 'Зарегистрироваться' }}
      </BaseButton>
    </div>

    <div class="register-form__links">
      <button 
        type="button"
        @click="$emit('switch-to-login')"
        class="register-form__link"
      >
        Уже есть аккаунт? Войти
      </button>
    </div>
  </form>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import BaseButton from '../common/BaseButton.vue'

export default {
  name: 'RegisterForm',
  
  components: {
    BaseButton
  },
  
  emits: ['success', 'switch-to-login'],
  
  data() {
    return {
      form: {
        name: '',
        surname: '',
        email: '',
        phoneNumber: '',
        password: '',
        confirmPassword: ''
      },
      errors: {}
    }
  },
  
  computed: {
    ...mapGetters('auth', ['loading', 'error'])
  },
  
  methods: {
    ...mapActions('auth', ['register']),
    
    validateForm() {
      this.errors = {}
      
      if (!this.form.name) {
        this.errors.name = 'Имя обязательно'
      } else if (this.form.name.length < 2) {
        this.errors.name = 'Имя должно быть не менее 2 символов'
      }
      
      if (!this.form.surname) {
        this.errors.surname = 'Фамилия обязательна'
      } else if (this.form.surname.length < 2) {
        this.errors.surname = 'Фамилия должна быть не менее 2 символов'
      }
      
      if (!this.form.email) {
        this.errors.email = 'Email обязателен'
      } else if (!/\S+@\S+\.\S+/.test(this.form.email)) {
        this.errors.email = 'Неверный формат email'
      }
      
      if (!this.form.phoneNumber) {
        this.errors.phoneNumber = 'Телефон обязателен'
      } else if (!/^[\d\s\+\-\(\)]+$/.test(this.form.phoneNumber)) {
        this.errors.phoneNumber = 'Неверный формат телефона'
      }
      
      if (!this.form.password) {
        this.errors.password = 'Пароль обязателен'
      } else if (this.form.password.length < 6) {
        this.errors.password = 'Пароль должен быть не менее 6 символов'
      }
      
      if (!this.form.confirmPassword) {
        this.errors.confirmPassword = 'Подтверждение пароля обязательно'
      } else if (this.form.password !== this.form.confirmPassword) {
        this.errors.confirmPassword = 'Пароли не совпадают'
      }
      
      return Object.keys(this.errors).length === 0
    },
    
    async handleSubmit() {
      if (!this.validateForm()) {
        return
      }
      
      try {
        await this.register({
          name: this.form.name,
          surname: this.form.surname,
          email: this.form.email,
          phoneNumber: this.form.phoneNumber,
          password: this.form.password
        })
        
        this.$emit('success')
      } catch (error) {

        console.error('Registration error:', error)
      }
    }
  }
}
</script>

<style scoped>
.register-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.register-form__row {
  display: flex;
  gap: 16px;
}

.register-form__field {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.register-form__label {
  margin-bottom: 6px;
  font-weight: 600;
  color: #2c3e50;
  font-size: 14px;
}

.register-form__input {
  padding: 10px 14px;
  border: 2px solid #ecf0f1;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.3s;
  outline: none;
}

.register-form__input:focus {
  border-color: #3498db;
}

.register-form__input--error {
  border-color: #e74c3c;
}

.register-form__error {
  margin-top: 4px;
  color: #e74c3c;
  font-size: 12px;
}

.register-form__general-error {
  padding: 12px;
  background-color: #fee;
  border: 1px solid #e74c3c;
  border-radius: 8px;
  color: #e74c3c;
  font-size: 14px;
  text-align: center;
}

.register-form__actions {
  margin-top: 8px;
}

.register-form__submit {
  width: 100%;
  padding: 12px;
  font-size: 16px;
  font-weight: 600;
}

.register-form__links {
  text-align: center;
  margin-top: 8px;
}

.register-form__link {
  background: none;
  border: none;
  color: #3498db;
  cursor: pointer;
  font-size: 14px;
  text-decoration: underline;
  padding: 4px 0;
}

.register-form__link:hover {
  color: #2980b9;
}
</style>
