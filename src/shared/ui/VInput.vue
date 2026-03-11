<script lang="ts" setup>
import { ref, computed } from "vue";

type InputProps = {
  placeholder?: string;
  label?: string;
  error?: string;
  type?: string;
  modelValue?: string;
  supportTitle?: string;
  disabled?: boolean;
  variant?: "default" | "search";
};

const props = defineProps<InputProps>();
const emit = defineEmits(["update:modelValue"]);

const showPassword = ref(false);

const onInput = (event: Event) => {
  if (props.disabled) return;
  const target = event.target as HTMLInputElement;
  emit("update:modelValue", target.value);
};
</script>

<template>
  <div class="mb-3">
    <label
        v-if="props.label"
        class="form-label"
        :class="props.disabled ? 'text-muted' : ''"
    >
      {{ props.label }}
    </label>

    <div class="input-group">
      <input
          v-bind="$attrs"
          :type="props.type"
          :value="props.modelValue"
          :placeholder="props.placeholder"
          :disabled="props.disabled"
          @input="onInput"
          :class="[
          'form-control',
          props.error ? 'is-invalid' : '',
          props.variant === 'search' ? 'rounded-pill' : ''
        ]"
      />
    </div>

    <div v-if="props.error" class="invalid-feedback">
      {{ props.error }}
    </div>

    <div v-else-if="props.supportTitle" class="form-text">
      {{ props.supportTitle }}
    </div>
  </div>
</template>