<script setup>
import { RouterLink, RouterView } from 'vue-router'
// import WeatherMockup from './components/mockup/WeatherMockup.vue'
// import WeatherParent from './components/component/WeatherParent.vue'
import UnitToggler from './components/UnitToggler.vue'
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

  <div class="pixel-star star-1" aria-hidden="true">*</div>
  <div class="pixel-star star-2" aria-hidden="true">*</div>
  <div class="pixel-star star-3" aria-hidden="true">*</div>

  <div class="app-container">
    <h1>
      <i class="fa-solid fa-cloud-sun"></i>
      WEATHER MONSTER
    </h1>

    <nav class="nav-bar">
      <RouterLink to="/" class="nav-link">Game</RouterLink>
      <RouterLink to="/about" class="nav-link">About</RouterLink>
      <UnitToggler />
    </nav>

    <hr />
    <RouterView />
    <!-- <WeatherMockup /> -->
    <!-- <WeatherParent /> -->
  </div>
</template>

<style>
@import './assets/main.css';

.nav-bar {
  display: flex;
  justify-content: center;
  gap: 18px;
  margin: 20px 0 28px;
}

.nav-link {
  padding: 10px 22px;
  border: 4px solid #25345e;
  background: #ffd45f;
  color: #25345e;
  text-decoration: none;
  font-weight: 700;
  box-shadow: 4px 4px 0 #25345e;
  transition:
    transform 80ms steps(2),
    box-shadow 80ms steps(2),
    background-color 80ms steps(2);
}

.nav-link:hover {
  background: #ffe591;
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 #25345e;
}

.nav-link:active {
  transform: translate(3px, 3px);
  box-shadow: none;
}

.nav-link.router-link-active {
  background: #64b64c;
  color: #fff;
}
</style>
