<script setup>
import { ref } from 'vue'

const weatherList = ref([
  { id: 'city_01', name: 'Seoul', temp: 28, status: 'Sunny' },
  { id: 'city_02', name: 'Suwon', temp: 24, status: 'Raining' },
  { id: 'city_03', name: 'Busan', temp: 26, status: 'Cloudy' },
])

const searchQuery = ref('')
const selectedCityInfo = ref('BEAT THE WEAHTHER!')

const showDetail = (cityName, status) => {
  window.alert(`${cityName}'s status is ${status}`)
}
</script>

<template>
  <div class="dashboard-wrapper">
    <section class="search-box">
      <h3>Select Your City</h3>
      <input
        type="text"
        :value="searchQuery"
        @input="(e) => (searchQuery = e.target.value)"
        placeholder="Enter City Name"
      />
      <p>
        Searching··· <strong>{{ searchQuery }}</strong>
      </p>
    </section>

    <section class="list-box">
      <h3>··· 👾 Catch Current Weather 👾 ···</h3>

      <div
        v-for="item in weatherList"
        :key="item.id"
        class="weather-card"
        @click="selectedCityInfo = `${item.name}이 선택되었습니다.`"
      >
        <h4>{{ item.name }} -> {{ item.status }}</h4>
        <p>It's {{ item.temp }}°C</p>

        <span v-if="item.temp >= 25" class="badge hot">🔥 Heat Fire 🔥</span>
        <span v-else class="badge cool">❄️ Cool Age ❄️</span>

        <button class="btn-detail" @click.stop="showDetail(item.name, item.status)">Detail</button>
      </div>
    </section>

    <div class="status-bar">
      {{ selectedCityInfo }}
    </div>
  </div>
</template>
