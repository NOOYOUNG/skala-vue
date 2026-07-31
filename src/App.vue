<script setup>
import WeatherMockup from './components/component/WeatherMockup.vue'
</script>

<template>
  <div class="pixel-monster slime-monster" aria-hidden="true">
    <span class="monster-eye eye-left"></span>
    <span class="monster-eye eye-right"></span>
    <span class="monster-mouth"></span>
  </div>

  <div class="pixel-monster cloud-monster" aria-hidden="true">
    <span class="cloud-wing wing-left"></span>
    <span class="cloud-wing wing-right"></span>
    <span class="monster-eye eye-left"></span>
    <span class="monster-eye eye-right"></span>
    <span class="monster-mouth"></span>
  </div>

  <div class="app-container">
    <h1>WEATHER MARIO</h1>
    <hr />
    <WeatherMockup />
  </div>
</template>

<style>
@import './styles/main.css';
</style>

<!-- TODO List Mockup -->
<!-- <script setup>
import { ref, computed } from 'vue'

const todos = ref([])
const text = ref('')
let nextId = 1

const totalCount = computed(() => todos.value.length)
const completedCount = computed(() => todos.value.filter((t) => t.done).length)

function addTodo() {
  if (text.value.trim() === '') return
  todos.value.push({ id: nextId++, text: text.value, done: false })
  text.value = ''
}

function removeCompleted() {
  todos.value = todos.value.filter((t) => !t.done)
}
</script>

<template>
  <h2>Todo List (전체 : {{ totalCount }}개 / 완료 : {{ completedCount }}개)</h2>
  <input v-model="text" @keyup.enter="addTodo" placeholder="Add a todo" />
  <button @click="addTodo">Add</button>
  <button @click="removeCompleted">Remove Completed</button>

  <ul>
    <li v-for="todo in todos" :key="todo.id">
      <input type="checkbox" v-model="todo.done" />
      <span :class="{ done: todo.done }">{{ todo.text }}</span>
    </li>
  </ul>
</template>

<style scoped>
.done {
  text-decoration: line-through;
  color: gray;
}
</style> -->
