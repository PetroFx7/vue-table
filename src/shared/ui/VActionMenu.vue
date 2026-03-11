<script setup lang="ts">
import { ref, nextTick, onMounted, onBeforeUnmount } from "vue";

type Action = {
  label: string;
  value: string;
  danger?: boolean;
};

const props = defineProps<{ actions: Action[] }>();
const emit = defineEmits(["select"]);

const isOpen = ref(false);
const buttonRef = ref<HTMLElement | null>(null);

const position = ref({ top: 0, left: 0 });

const toggle = async () => {
  isOpen.value = !isOpen.value;

  if (isOpen.value) {
    await nextTick();
    updatePosition();
  }
};

const updatePosition = () => {
  const rect = buttonRef.value?.getBoundingClientRect();
  if (!rect) return;

  position.value = {
    top: rect.bottom + window.scrollY + 6,
    left: rect.right + window.scrollX - 160,
  };
};

const close = () => {
  isOpen.value = false;
};

const handleClickOutside = (e: MouseEvent) => {
  if (!buttonRef.value?.contains(e.target as Node)) {
    close();
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<template>
  <div class="action-wrapper">
    <button
        ref="buttonRef"
        class="action-btn"
        @click.stop="toggle"
    >
      ⋯
    </button>

    <Teleport to="body">
      <div
          v-if="isOpen"
          class="action-menu"
          :style="{
          top: position.top + 'px',
          left: position.left + 'px'
        }"
      >
        <button
            v-for="action in props.actions"
            :key="action.value"
            class="action-item"
            :class="{ danger: action.danger }"
            @click="emit('select', action.value); close()"
        >
          {{ action.label }}
        </button>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.action-wrapper {
  display: inline-block;
}

.action-btn {
  border: none;
  background: transparent;
  font-size: 18px;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}

.action-btn:hover {
  background: #f1f3f5;
}

.action-menu {
  position: absolute;
  width: 160px;

  background: white;
  border-radius: 10px;
  border: 1px solid #e5e7eb;

  box-shadow: 0 12px 28px rgba(0,0,0,0.08);
  overflow: hidden;

  z-index: 1000;

  animation: dropdown 0.15s ease;
}

.action-item {
  width: 100%;
  border: none;
  background: none;

  text-align: left;
  padding: 10px 14px;
  font-size: 14px;

  cursor: pointer;
  transition: background 0.15s;
}

.action-item:hover {
  background: #f8f9fa;
}

.action-item.danger {
  color: #dc3545;
}

.action-item.danger:hover {
  background: #fff5f5;
}

@keyframes dropdown {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>