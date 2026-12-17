<template>
  <div class="form-field" :class="fieldClasses">
    
    <label 
      v-if="label"
      :for="inputId"
      class="form-field__label"
    >
      {{ label }}
      <span v-if="required" class="form-field__required">*</span>
    </label>

    
    <div class="form-field__input-wrapper">
      
      <input
        v-if="inputType === 'input'"
        :id="inputId"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :min="min"
        :max="max"
        :step="step"
        :maxlength="maxlength"
        :pattern="pattern"
        class="form-field__input"
        @input="$emit('update:modelValue', $event.target.value)"
        @focus="$emit('focus', $event)"
        @blur="$emit('blur', $event)"
        @change="$emit('change', $event)"
      />

      
      <textarea
        v-else-if="inputType === 'textarea'"
        :id="inputId"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :rows="rows"
        :maxlength="maxlength"
        class="form-field__textarea"
        @input="$emit('update:modelValue', $event.target.value)"
        @focus="$emit('focus', $event)"
        @blur="$emit('blur', $event)"
        @change="$emit('change', $event)"
      ></textarea>

      
      <select
        v-else-if="inputType === 'select'"
        :id="inputId"
        :value="modelValue"
        :disabled="disabled"
        :required="required"
        class="form-field__select"
        @change="$emit('update:modelValue', $event.target.value)"
        @focus="$emit('focus', $event)"
        @blur="$emit('blur', $event)"
      >
        <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
        <option
          v-for="option in options"
          :key="getOptionValue(option)"
          :value="getOptionValue(option)"
        >
          {{ getOptionLabel(option) }}
        </option>
      </select>

      
      <span v-if="rightIcon" class="form-field__icon form-field__icon--right">
        {{ rightIcon }}
      </span>
    </div>

    
    <div v-if="description" class="form-field__description">
      {{ description }}
    </div>

    
    <div v-if="error" class="form-field__error">
      {{ error }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'FormField',
  props: {
    modelValue: {
      type: [String, Number],
      default: ''
    },
    label: {
      type: String,
      default: null
    },
    type: {
      type: String,
      default: 'text'
    },
    inputType: {
      type: String,
      default: 'input',
      validator: (value) => ['input', 'textarea', 'select'].includes(value)
    },
    placeholder: {
      type: String,
      default: null
    },
    description: {
      type: String,
      default: null
    },
    error: {
      type: String,
      default: null
    },
    disabled: {
      type: Boolean,
      default: false
    },
    readonly: {
      type: Boolean,
      default: false
    },
    required: {
      type: Boolean,
      default: false
    },
    rightIcon: {
      type: String,
      default: null
    },

    min: {
      type: [String, Number],
      default: null
    },
    max: {
      type: [String, Number],
      default: null
    },
    step: {
      type: [String, Number],
      default: null
    },

    maxlength: {
      type: [String, Number],
      default: null
    },
    pattern: {
      type: String,
      default: null
    },

    rows: {
      type: [String, Number],
      default: 3
    },

    options: {
      type: Array,
      default: () => []
    },
    optionValue: {
      type: String,
      default: 'value'
    },
    optionLabel: {
      type: String,
      default: 'label'
    }
  },
  computed: {
    inputId() {
      return `form-field-${this.$.uid}`
    },
    fieldClasses() {
      return {
        'form-field--disabled': this.disabled,
        'form-field--readonly': this.readonly,
        'form-field--error': this.error,
        'form-field--required': this.required,
        'form-field--has-icon': this.rightIcon
      }
    }
  },
  methods: {
    getOptionValue(option) {
      if (typeof option === 'object' && option !== null) {
        return option[this.optionValue]
      }
      return option
    },
    getOptionLabel(option) {
      if (typeof option === 'object' && option !== null) {
        return option[this.optionLabel]
      }
      return option
    }
  },
  emits: ['update:modelValue', 'focus', 'blur', 'change']
}
</script>

<style scoped>
.form-field {
  margin-bottom: 16px;
}

.form-field__label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 6px;
  cursor: pointer;
}

.form-field__required {
  color: #ef4444;
  margin-left: 2px;
}

.form-field__input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.form-field__input,
.form-field__textarea,
.form-field__select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  color: #374151;
  background: white;
  transition: all 0.2s ease;
  font-family: inherit;
}

.form-field__input:focus,
.form-field__textarea:focus,
.form-field__select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-field__input::placeholder,
.form-field__textarea::placeholder {
  color: #9ca3af;
}

.form-field__textarea {
  resize: vertical;
  min-height: 80px;
}

.form-field__select {
  cursor: pointer;
  padding-right: 40px;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 12px center;
  background-repeat: no-repeat;
  background-size: 16px;
  appearance: none;
}

.form-field--has-icon .form-field__input,
.form-field--has-icon .form-field__select {
  padding-right: 40px;
}

.form-field__icon {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  color: #6b7280;
  font-size: 16px;
  pointer-events: none;
}

.form-field__icon--right {
  right: 12px;
}

.form-field__description {
  margin-top: 6px;
  font-size: 12px;
  color: #6b7280;
  line-height: 1.4;
}

.form-field__error {
  margin-top: 6px;
  font-size: 12px;
  color: #ef4444;
  line-height: 1.4;
}

.form-field--disabled .form-field__input,
.form-field--disabled .form-field__textarea,
.form-field--disabled .form-field__select {
  background: #f9fafb;
  color: #9ca3af;
  cursor: not-allowed;
}

.form-field--disabled .form-field__label {
  color: #9ca3af;
}

.form-field--readonly .form-field__input,
.form-field--readonly .form-field__textarea {
  background: #f9fafb;
  cursor: default;
}

.form-field--error .form-field__input,
.form-field--error .form-field__textarea,
.form-field--error .form-field__select {
  border-color: #ef4444;
}

.form-field--error .form-field__input:focus,
.form-field--error .form-field__textarea:focus,
.form-field--error .form-field__select:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

@media (max-width: 768px) {
  .form-field__input,
  .form-field__textarea,
  .form-field__select {
  }
}
</style>
