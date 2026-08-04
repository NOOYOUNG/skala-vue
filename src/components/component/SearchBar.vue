<script setup>
defineProps({
  searchQuery: {
    type: String,
    required: true,
  },
})

defineEmits(['update-query', 'search'])
</script>

<template>
  <input
    type="text"
    :value="searchQuery"
    @input="$emit('update-query', $event.target.value)"
    @keyup.enter="$emit('search')"
    placeholder="Enter City Name"
  />

  <p>
    Searching··· <strong>{{ searchQuery }}</strong>
  </p>
</template>

<style scoped>
input {
  width: 100%;
  padding: 12px 14px;
  border: 4px solid #25345e;
  border-radius: 0;
  outline: none;
  color: #25345e;
  background: #eaf8ff;
  box-shadow: inset 3px 3px 0 #bad9e8;
}

input:focus {
  background: #fff8bc;
  box-shadow: inset 3px 3px 0 #e7c86d;
}

p {
  min-height: 1.5em;
  margin: 14px 0 0;
}

strong {
  color: #50b331;
}
</style>
