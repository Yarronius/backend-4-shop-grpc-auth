<template>
  <form @submit.prevent="submit" class="client-form">
    <div class="form-group">
      <label for="client_name">Имя</label>
      <input
        id="client_name"
        v-model="form.client_name"
        type="text"
        placeholder="Введите имя клиента"
      />
    </div>

    <div class="form-group">
      <label for="client_surname">Фамилия</label>
      <input
        id="client_surname"
        v-model="form.client_surname"
        type="text"
        placeholder="Введите фамилию клиента"
      />
    </div>

    <div class="form-group">
      <label for="birthday">Дата рождения</label>
      <input
        id="birthday"
        v-model="form.birthday"
        type="date"
      />
    </div>

    <div class="form-group">
      <label for="gender">Пол</label>
      <select id="gender" v-model="form.gender">
        <option value="">Выберите пол</option>
        <option value="male">Мужской</option>
        <option value="female">Женский</option>
      </select>
    </div>

    
    <div class="address-section">
      <h4>Адрес</h4>
      
      <div class="form-group">
        <label for="country">Страна</label>
        <input
          id="country"
          v-model="form.address.country"
          type="text"
          placeholder="Введите страну"
        />
      </div>

      <div class="form-group">
        <label for="city">Город</label>
        <input
          id="city"
          v-model="form.address.city"
          type="text"
          placeholder="Введите город"
        />
      </div>

      <div class="form-group">
        <label for="street">Улица</label>
        <input
          id="street"
          v-model="form.address.street"
          type="text"
          placeholder="Введите улицу"
        />
      </div>
    </div>

    <div class="form-actions">
      <button type="button" @click="$emit('cancel')" class="btn btn-cancel">
        Отмена
      </button>
      <button type="submit" class="btn btn-primary" :disabled="loading">
        {{ loading ? 'Создание...' : 'Создать' }}
      </button>
    </div>
  </form>
</template>

<script>
export default {
  name: 'ClientForm',
  props: {
    client: {
      type: Object,
      default: null
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  emits: ['submit', 'cancel'],
  data() {
    return {
      form: {
        client_name: '',
        client_surname: '',
        birthday: '',
        gender: '',
        address: {
          country: '',
          city: '',
          street: ''
        }
      }
    }
  },
  watch: {
    client: {
      handler(newClient) {
        if (newClient) {
          this.form = {
            client_name: newClient.client_name || '',
            client_surname: newClient.client_surname || '',
            birthday: newClient.birthday || '',
            gender: newClient.gender || '',
            address: {
              country: newClient.address?.country || '',
              city: newClient.address?.city || '',
              street: newClient.address?.street || ''
            }
          }
        }
      },
      immediate: true
    }
  },
  methods: {
    submit() {
      this.$emit('submit', { ...this.form })
    },
    reset() {
      this.form = {
        client_name: '',
        client_surname: '',
        birthday: '',
        gender: '',
        address: {
          country: '',
          city: '',
          street: ''
        }
      }
    }
  }
}
</script>

<style scoped>
.client-form {
  max-width: 500px;
  margin: 0 auto;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #333;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #007bff;
}

.address-section {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
}

.address-section h4 {
  margin: 0 0 15px 0;
  color: #333;
  font-size: 1.1em;
}

.form-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 20px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.btn-cancel {
  background-color: #6c757d;
  color: white;
}

.btn-cancel:hover {
  background-color: #5a6268;
}

.btn-primary {
  background-color: #007bff;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #0056b3;
}

.btn-primary:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .client-form {
    max-width: 100%;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
  }
}
</style>
