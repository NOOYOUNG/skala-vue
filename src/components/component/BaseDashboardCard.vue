<script setup>
defineProps({
  cardClass: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <section class="dashboard-card" :class="cardClass">
    <h3><slot name="title" /></h3>
    <slot />
  </section>
</template>

<style scoped>
.dashboard-card {
  padding: 20px;
  border: 4px solid #25345e;
  background: #fffdf2;
  box-shadow: 5px 5px 0 #84a3b8;
}

.dashboard-card h3 {
  margin: 0 0 16px;
  color: #25345e;
  font-size: 1.1rem;
}

@media (max-width: 560px) {
  .dashboard-card {
    padding: 14px;
  }
}
</style>
