<script setup lang="ts">
import { computed } from "vue";

type ButtonProps = {
  text?: string;
  disabled?: boolean;
  icon?: string;
  iconPosition?: "left" | "right";
  to?: string;
  loading?: boolean;
  variant?: "primary" | "ghost" | "table" | "danger" | "outline";
  size?: "sm" | "md";
  type?: "button" | "submit";
};

const props = withDefaults(defineProps<ButtonProps>(), {
  text: "",
  variant: "primary",
  size: "md",
  iconPosition: "left",
  type: "button",
});

const isLink = computed(() => !!props.to);
const isDisabled = computed(() => props.disabled || props.loading);

const variantClasses = computed(() => {
  return [
    "v-btn",
    `v-btn--${props.variant}`,
    `v-btn--${props.size}`,
    {
      "is-loading": props.loading,
    },
  ];
});
</script>

<template>
  <component
      :is="isLink ? 'RouterLink' : 'button'"
      v-bind="
      isLink
        ? { to: props.to }
        : { type: props.type, disabled: isDisabled }
    "
      :class="variantClasses"
  >
    <span
        v-if="props.icon && props.iconPosition === 'left'"
        class="v-btn__icon"
    >
      {{ props.icon }}
    </span>

    <span v-if="props.text" class="v-btn__text">
      {{ props.text }}
    </span>

    <span
        v-if="props.icon && props.iconPosition === 'right'"
        class="v-btn__icon"
    >
      {{ props.icon }}
    </span>

    <span v-if="props.loading" class="v-btn__loader" />
  </component>
</template>

<style scoped>
.v-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  border-radius: 8px;
  border: 1px solid transparent;

  font-size: 14px;
  font-weight: 500;

  cursor: pointer;
  transition: all 0.15s ease;

  text-decoration: none;
}

.v-btn--sm {
  padding: 4px 10px;
  font-size: 13px;
}

.v-btn--md {
  padding: 6px 14px;
}

.v-btn--primary {
  background: #0d6efd;
  color: white;
}

.v-btn--primary:hover {
  background: #0b5ed7;
}

.v-btn--ghost {
  background: transparent;
  border: 1px solid #dee2e6;
}

.v-btn--ghost:hover {
  background: #f8f9fa;
}

.v-btn--table {
  padding: 4px 8px;
  border-radius: 6px;
  background: transparent;
  border: none;
}

.v-btn--table:hover {
  background: #f1f3f5;
}
.v-btn--danger {
  background: #dc3545;
  color: white;
}
.v-btn--danger:hover {
  background: #c82333;
}

.v-btn--outline {
  background: transparent;
  border: 1px solid #0d6efd;
  color: #0d6efd;
}

.v-btn--outline:hover {
  background: #0d6efd;
  color: white;
}

.v-btn__icon {
  display: flex;
  font-size: 16px;
}

.v-btn__loader {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255,255,255,0.5);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.v-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>