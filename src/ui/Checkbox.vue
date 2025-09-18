<template>
  <div class="checkbox-container" :class="size">
    <input
      type="checkbox"
      :id="checkboxId"
      class="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      @change="handleChange"
    />
    <label :for="checkboxId" class="checkbox-label">
      {{ text }}
    </label>
  </div>
</template>

<script>
export default {
  props: {
    text: {
      type: String,
      required: true,
    },
    checked: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    size: {
      type: String,
      default: "medium",
      validator: (value) => ["small", "medium", "large"].includes(value),
    },
  },
  emits: ["change", "update:checked"],
  data() {
    return {
      uniqueId: `checkbox-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 9)}`,
    };
  },
  computed: {
    checkboxId() {
      return this.uniqueId;
    },
    modelValue: {
      get() {
        return this.checked;
      },
      set(value) {
        this.$emit("update:checked", value);
      },
    },
  },
  methods: {
    handleChange(event) {
      const isChecked = event.target.checked;
      this.modelValue = isChecked;
      this.$emit("change", isChecked);
    },
  },
};
</script>

<style scoped>
.checkbox {
  position: absolute;
  opacity: 0;
  cursor: pointer;
}

.checkbox + label {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  font-family: "Arial", sans-serif;
  font-size: 16px;
  color: #333;
  transition: all 0.3s ease;
  user-select: none;
  position: relative;
}

.checkbox + label::before {
  content: "";
  border: 2px solid #90caf9;
  border-radius: 4px;
  margin-right: 12px;
  background: white;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(33, 150, 243, 0.1);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.checkbox-container.small .checkbox + label::before {
  width: 16px;
  height: 16px;
}

.checkbox-container.medium .checkbox + label::before {
  width: 22px;
  height: 22px;
}

.checkbox-container.large .checkbox + label::before {
  width: 28px;
  height: 28px;
}

.checkbox + label:hover::before {
  border-color: #64b5f6;
  box-shadow: 0 4px 8px rgba(33, 150, 243, 0.2);
  transform: scale(1.05);
}

.checkbox:checked + label::before {
  background: linear-gradient(145deg, #1976d2, #2196f3);
  border-color: #1976d2;
  box-shadow: 0 4px 8px rgba(33, 150, 243, 0.3);
}

.checkbox:checked + label::after {
  content: "✓";
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  color: white;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.2s ease;
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.checkbox:focus + label::before {
  box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.3),
    0 2px 4px rgba(33, 150, 243, 0.2);
  border-color: #42a5f5;
}

.checkbox:disabled + label {
  cursor: not-allowed;
  color: #bdbdbd;
}

.checkbox:disabled + label::before {
  background: #f5f5f5;
  border-color: #e0e0e0;
  box-shadow: none;
}

.checkbox:disabled:checked + label::before {
  background: #bbdefb;
  border-color: #90caf9;
}

.checkbox:disabled:checked + label::after {
  color: #78909c;
}

.checkbox:active + label::before {
  transform: scale(0.95);
}

.checkbox.dark + label::before {
  border-color: #64b5f6;
}

.checkbox.dark:checked + label::before {
  background: linear-gradient(145deg, #0d47a1, #1565c0);
  border-color: #0d47a1;
}

.checkbox.dark:checked + label::after {
  color: white;
}

.checkbox.cyan + label::before {
  border-color: #4dd0e1;
}

.checkbox.cyan:checked + label::before {
  background: linear-gradient(145deg, #00bcd4, #00e5ff);
  border-color: #00bcd4;
}

.checkbox.cyan:checked + label::after {
  color: #006064;
  font-weight: 900;
}

.checkbox.large + label::before {
  width: 28px;
  height: 28px;
}

.checkbox.large:checked + label::after {
  left: 6px;
  font-size: 20px;
  width: 28px;
  height: 28px;
}

@keyframes checkmarkAnimation {
  0% {
    opacity: 0;
    transform: translateY(-50%) scale(0.5);
  }

  50% {
    transform: translateY(-50%) scale(1.2);
  }

  100% {
    opacity: 1;
    transform: translateY(-50%) scale(1);
  }
}

.checkbox:checked + label::after {
  animation: checkmarkAnimation 0.3s ease-out;
}
</style>
