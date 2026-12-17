<template>
  <BaseModal :visible="true" @close="$emit('close')">
    <template #header>
      <h2 class="change-password-modal__title">Смена пароля</h2>
    </template>

    <template #default>
      <form @submit.prevent="handleSubmit" class="change-password-form">
        <div class="change-password-form__field">
          <label for="oldPassword" class="change-password-form__label">Текущий пароль</label>
          <input
            id="oldPassword"
            v-model="form.oldPassword"
            type="password"
            required
            class="change-password-form__input"
            :class="{ 'change-password-form__input--error': errors.oldPassword }"
            placeholder="Введите текущий пароль"
          />
          <span v-if="errors.oldPassword" class="change-password-form__error">{{ errors.oldPassword }}</span>
        </div>

        <div class="change-password-form__field">
          <label for="newPassword" class="change-password-form__label">Новый пароль</label>
          <input
            id="newPassword"
            v-model="form.newPassword"
            type="password"
            required
            class="change-password-form__input"
            :class="{ 'change-password-form__input--error': errors.newPassword }"
            placeholder="Введите новый пароль"
          />
          <span v-if="errors.newPassword" class="change-password-form__error">{{ errors.newPassword }}</span>
        </div>

        <div class="change-password-form__field">
          <label for="confirmPassword" class="change-password-form__label">Подтвердите новый пароль</label>
          <input
            id="confirmPassword"
            v-model="form.confirmPassword"
            type="password"
            required
            class="change-password-form__input"
            :class="{ 'change-password-form__input--error': errors.confirmPassword }"
            placeholder="Повторите новый пароль"
          />
          <span v-if="errors.confirmPassword" class="change-password-form__error">{{ errors.confirmPassword }}</span>
        </div>

        <div v-if="error" class="change-password-form__general-error">
          {{ error }}
        </div>

        <div class="change-password-form__actions">
          <BaseButton
            type="button"
            variant="default"
            @click="$emit('close')"
            class="change-password-form__cancel"
          >
            Отмена
          </BaseButton>
          <BaseButton
            type="submit"
            variant="primary"
            :loading="loading"
            :disabled="loading"
            class="change-password-form__submit"
          >
            {{ loading ? 'Сохранение...' : 'Сменить пароль' }}
          </BaseButton>
        </div>
      </form>
    </template>
  </BaseModal>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import BaseModal from '../common/BaseModal.vue'
import BaseButton from '../common/BaseButton.vue'

export default {
  name: 'ChangePasswordModal',
  
  components: {
    BaseModal,
    BaseButton
  },
  
  emits: ['close'],
  
  data() {
    return {
      form: {
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      },
      errors: {}
    }
  },
  
  computed: {
    ...mapGetters('auth', ['loading', 'error'])
  },
  
  methods: {
    ...mapActions('auth', ['changePassword']),
    
    validateForm() {
      this.errors = {}
      
      if (!this.form.oldPassword) {
        this.errors.oldPassword = 'Текущий пароль обязателен'
      }
      
      if (!this.form.newPassword) {
        this.errors.newPassword = 'Новый пароль обязателен'
      } else if (this.form.newPassword.length < 6) {
        this.errors.newPassword = 'Пароль должен быть не менее 6 символов'
      }
      
      if (!this.form.confirmPassword) {
        this.errors.confirmPassword = 'Подтверждение пароля обязательно'
      } else if (this.form.newPassword !== this.form.confirmPassword) {
        this.errors.confirmPassword = 'Пароли не совпадают'
      }
      
      if (this.form.oldPassword === this.form.newPassword) {
        this.errors.newPassword = 'Новый пароль должен отличаться от текущего'
      }
      
      return Object.keys(this.errors).length === 0
    },
    
    async handleSubmit() {
      if (!this.validateForm()) {
        return
      }
      
      try {
        await this.changePassword({
          oldPassword: this.form.oldPassword,
          newPassword: this.form.newPassword
        })
        
        this.$store.dispatch('notifications/showSuccess', 'Пароль успешно изменён!')
        
        this.$emit('close')
      } catch (error) {

        console.error('Change password error:', error)
      }
    }
  }
}
</script>

<style scoped>
.change-password-modal__title {
  margin: 0;
  color: #2c3e50;
  font-size: 24px;
  font-weight: 600;
  text-align: center;
}

.change-password-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.change-password-form__field {
  display: flex;
  flex-direction: column;
}

.change-password-form__label {
  margin-bottom: 8px;
  font-weight: 600;
  color: #2c3e50;
  font-size: 14px;
}

.change-password-form__input {
  padding: 12px 16px;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
  outline: none;
}

.change-password-form__input:focus {
  border-color: #3498db;
}

.change-password-form__input--error {
  border-color: #e74c3c;
}

.change-password-form__error {
  margin-top: 4px;
  color: #e74c3c;
  font-size: 12px;
}

.change-password-form__general-error {
  padding: 12px;
  background-color: #fee;
  border: 1px solid #e74c3c;
  border-radius: 8px;
  color: #e74c3c;
  font-size: 14px;
  text-align: center;
}

.change-password-form__actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 10px;
}

.change-password-form__cancel,
.change-password-form__submit {
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 600;
}
</style>
