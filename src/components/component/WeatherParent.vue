<script setup>
import { ref, computed, watch, watchEffect } from 'vue'
import BaseDashboardCard from './BaseDashboardCard.vue'
import SearchBar from './SearchBar.vue'
import WeatherCard from './WeatherCard.vue'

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

const handleSelectCard = (city) => {
  selectedCityInfo.value = `You choose the ${city.name}!`
}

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
    <BaseDashboardCard>
      <template #title>
        <i class="fa-solid fa-spinner"></i>
        Select Your City
      </template>

      <SearchBar :search-query="searchQuery" @update-query="searchQuery = $event" />
    </BaseDashboardCard>

    <BaseDashboardCard>
      <template #title>··· 👾 Catch Current Weather 👾 ···</template>

      <WeatherCard
        v-for="item in filteredWeatherList"
        :key="item.id"
        :city="item"
        @select-card="handleSelectCard"
        @click-detail="showDetail"
      />

      <p v-if="filteredWeatherList.length === 0" class="empty-message">
        No matching cities found for "<strong>{{ searchQuery }}</strong
        >".
      </p>
    </BaseDashboardCard>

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

<style scoped>
.dashboard-wrapper {
  display: grid;
  gap: 22px;
}

.status-bar {
  padding: 13px 16px;
  border: 4px solid #25345e;
  color: #fff;
  background: #354d7d;
  box-shadow: 5px 5px 0 #17213e;
  text-align: center;
  font-weight: 700;
}

.status-bar::before {
  content: '▶ ';
  color: #ffd45f;
}

.empty-message {
  margin-top: 14px;
}

.weather-effect {
  position: fixed;
  font-size: 70px;
  transform: translate(-50%, -50%);
  z-index: 9999;
  animation: fly-weather 1.2s ease-out forwards;
  color: #ffd45f;
  filter: drop-shadow(4px 4px 0 #25345e);
}

@keyframes fly-weather {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.2);
  }

  20% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.2);
  }

  100% {
    opacity: 0;
    transform: translate(120px, -180px) scale(0.6);
  }
}
</style>
