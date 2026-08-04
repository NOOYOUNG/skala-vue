<script setup>
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <button class="unit-btn" @click="configStore.toggleUnit">
    {{ configStore.unitLabel }}
  </button>
</template>

<style scoped>
.unit-btn {
  float: right;
  padding: 6px 12px;
  border: 3px solid #25345e;
  background: #ffd45f;
  color: #25345e;
  font-weight: bold;
  box-shadow: 3px 3px 0 #25345e;
}

.unit-btn:active {
  transform: translate(3px, 3px);
  box-shadow: none;
}
</style>
