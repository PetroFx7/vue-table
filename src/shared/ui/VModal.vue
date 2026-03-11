<script setup lang="ts">
import { defineProps } from "vue";

const props = defineProps<{
  show: boolean;
  title?: string;
  size?: 'sm' | 'lg' | 'xl';
}>();


</script>

<template>
  <div v-if="props.show">

    <div class="modal fade show d-block" tabindex="-1" >
      <div :class="['modal-dialog', props.size ? `modal-${props.size}` : '']">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ props.title || 'Modal' }}</h5>
          </div>
          <div class="modal-body">
            <slot />
          </div>
          <div class="modal-footer">
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1055;
}

.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.5);
  z-index: 1050;
}
</style>