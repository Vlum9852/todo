<template>
  <button
    class="btn"
    :class="buttonClasses"
    :disabled="disabled"
    :type="nativeType"
    @click="handleClick"
  >
    {{ text }}
  </button>
</template>

<script>
export default {
  props: {
    text: {
      type: String,
      required: true,
    },
    nativeType: {
      type: String,
      default: "button",
      validator: (value) => ["button", "submit", "reset"].includes(value),
    },
    type: {
      type: String,
      default: "primary",
      validator: (value) =>
        ["primary", "secondary", "danger", "success"].includes(value),
    },
    size: {
      type: String,
      default: "medium",
      validator: (value) => ["small", "medium", "large"].includes(value),
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  emits: ["click"],
  computed: {
    buttonClasses() {
      return [
        `btn-${this.type}`,
        `btn-${this.size}`,
        { "btn-disabled": this.disabled },
      ];
    },
  },
  methods: {
    handleClick(event) {
      if (!this.disabled) {
        this.$emit("click", event);
      }
    },
  },
};
</script>

<style scoped>
.btn {
  color: white;
  border: none;
  border-radius: 8px;
  font-family: "Arial", sans-serif;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-small {
  padding: 8px 16px;
  font-size: 12px;
}

.btn-medium {
  padding: 12px 24px;
  font-size: 14px;
}

.btn-large {
  padding: 16px 32px;
  font-size: 16px;
}

.btn-primary {
  background: linear-gradient(145deg, #1976d2, #2196f3);
  box-shadow: 0 4px 8px rgba(33, 150, 243, 0.3);
}

.btn-primary:hover:not(.btn-disabled) {
  background: linear-gradient(145deg, #1565c0, #1976d2);
  box-shadow: 0 6px 12px rgba(33, 150, 243, 0.4);
  transform: translateY(-2px);
}

.btn-secondary {
  background: linear-gradient(145deg, #f5f5f5, #e0e0e0);
  color: #666;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.btn-secondary:hover:not(.btn-disabled) {
  background: linear-gradient(145deg, #e0e0e0, #d0d0d0);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  transform: translateY(-1px);
}

.btn-danger {
  background: linear-gradient(145deg, #f44336, #d32f2f);
  box-shadow: 0 4px 8px rgba(244, 67, 54, 0.3);
}

.btn-danger:hover:not(.btn-disabled) {
  background: linear-gradient(145deg, #d32f2f, #b71c1c);
  box-shadow: 0 6px 12px rgba(244, 67, 54, 0.4);
  transform: translateY(-2px);
}

.btn-success {
  background: linear-gradient(145deg, #4caf50, #388e3c);
  box-shadow: 0 4px 8px rgba(76, 175, 80, 0.3);
}

.btn-success:hover:not(.btn-disabled) {
  background: linear-gradient(145deg, #388e3c, #2e7d32);
  box-shadow: 0 6px 12px rgba(76, 175, 80, 0.4);
  transform: translateY(-2px);
}

.btn:active:not(.btn-disabled) {
  transform: translateY(0);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.btn:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.3),
    0 4px 8px rgba(33, 150, 243, 0.3);
}

.btn-disabled {
  background: linear-gradient(145deg, #90caf9, #bbdefb) !important;
  cursor: not-allowed;
  box-shadow: none !important;
  transform: none !important;
  opacity: 0.6;
}

.btn-disabled:hover {
  transform: none !important;
  box-shadow: none !important;
}
</style>
