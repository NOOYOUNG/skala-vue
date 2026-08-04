<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div>
    <div class="about-wrapper">
      <h2>About Weather Monster</h2>

      <h3>Welcome, Trainer!</h3>

      <p>
        Your mission is to explore cities and uncover their weather conditions. Every destination
        hides a different climate waiting to be discovered.
      </p>

      <p>
        Choose a city from the dashboard, enter the Weather Zone, and prepare for Sunny, Cloudy, or
        Rainy encounters.
      </p>

      <p>Good luck on your adventure!</p>

      <button class="btn-home" @click="router.push('/')">Main</button>
    </div>
  </div>
</template>

<style>
.about-wrapper {
  margin-top: 50px;
  text-align: center;
}

.about-wrapper h2 {
  margin-bottom: 10 px;
  color: #000000;
}

.about-wrapper h3 {
  margin-bottom: 10 px;
  color: #000000;
}

.about-wrapper p {
  margin-top: 30px;
  color: #25345e;
  font-size: 18px;
}
</style>
