<script setup>
// import WeatherMockup from './components/mockup/WeatherMockup.vue'
import WeatherParent from './components/component/WeatherParent.vue'
</script>

<template>
  <div class="hp-display">
    <span class="hp-label">HP</span>
    <i class="fa-solid fa-heart hp-heart"></i>
    <i class="fa-solid fa-heart hp-heart"></i>
    <i class="fa-solid fa-heart hp-heart"></i>
    <i class="fa-solid fa-heart hp-heart"></i>
    <i class="fa-solid fa-heart hp-heart"></i>
  </div>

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
    <h1>
      <i class="fa-solid fa-cloud-sun"></i>
      WEATHER MONSTER
    </h1>
    <hr />
    <!-- <WeatherMockup /> -->
    <WeatherParent />
  </div>
</template>

<style>
@import './styles/main.css';
</style>
