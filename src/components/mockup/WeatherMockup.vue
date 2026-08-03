<script setup>
import { ref, computed, watch, watchEffect } from 'vue'

const weatherList = ref([
  { id: 'city_01', name: 'Seoul', temp: 28, humidity: 60, status: 'Sunny' },
  { id: 'city_02', name: 'Suwon', temp: 24, humidity: 70, status: 'Raining' },
  { id: 'city_03', name: 'Busan', temp: 26, humidity: 65, status: 'Cloudy' },
])

const searchQuery = ref('')
const selectedCityInfo = ref('BEAT THE WEAHTHER!')

watch(selectedCityInfo, (newValue, oldValue) => {
  console.log(`Selected City Info changed from "${oldValue}" to "${newValue}"`)
})

watchEffect(() => {
  console.log(`Current search query: "${searchQuery.value}"`)
})

const filteredWeatherList = computed(() => {
  if (!searchQuery.value.trim()) {
    return weatherList.value
  }

  return weatherList.value.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.value.toLowerCase()),
  )
})

const selectedDetail = ref(null)

const weatherEffect = ref(null)
const effectPosition = ref({ x: 0, y: 0 })

const showDetail = (cityName, status, event) => {
  selectedDetail.value = { cityName, status }

  effectPosition.value = { x: event.clientX, y: event.clientY }

  if (status === 'Sunny') {
    weatherEffect.value = 'fa-solid fa-sun'
  } else if (status === 'Cloudy') {
    weatherEffect.value = 'fa-solid fa-cloud'
  } else if (status === 'Raining') {
    weatherEffect.value = 'fa-solid fa-cloud-rain'
  }

  // disappear after 3 seconds
  setTimeout(() => {
    weatherEffect.value = null
  }, 3000)
}
</script>

<template>
  <div class="dashboard-wrapper">
    <section class="search-box">
      <h3>
        <i class="fa-solid fa-spinner"></i>
        Select Your City
      </h3>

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
        v-for="item in filteredWeatherList"
        :key="item.id"
        class="weather-card"
        @click="selectedCityInfo = `You choose the ${item.name}!`"
      >
        <h4>{{ item.name }} -> {{ item.status }}</h4>
        <p>It's {{ item.temp }}°C</p>

        <span v-if="item.temp >= 25" class="badge hot">
          <i class="fa-solid fa-fire"></i>
          Heat Fire
          <i class="fa-solid fa-fire"></i>
        </span>

        <span v-else class="badge cool">
          <i class="fa-solid fa-snowflake"></i>
          Cool Age
          <i class="fa-solid fa-snowflake"></i>
        </span>

        <button class="btn-detail" @click.stop="showDetail(item.name, item.status, $event)">
          Sp. ATK
        </button>

        <p v-if="filteredWeatherList.length === 0">
          No matching cities found for "<strong>{{ searchQuery }}</strong
          >".
        </p>
      </div>
    </section>

    <div class="status-bar">
      {{ selectedCityInfo }}
    </div>
  </div>

  <i
    v-if="weatherEffect"
    :class="weatherEffect"
    class="weather-effect"
    :style="{
      left: effectPosition.x + 'px',
      top: effectPosition.y + 'px',
    }"
  />
</template>
