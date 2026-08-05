<script setup>
import { ref, computed, watch, watchEffect, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getCurrentWeather } from '@/api/weather.js'

import BaseDashboardCard from '../components/component/BaseDashboardCard.vue'
import SearchBar from '../components/component/SearchBar.vue'
import WeatherCard from '../components/component/WeatherCard.vue'

const router = useRouter()

// const weatherList = ref([
//   { id: 'city_01', name: 'Seoul', temp: 28, humidity: 60, status: 'Sunny' },
//   { id: 'city_02', name: 'Suwon', temp: 24, humidity: 70, status: 'Raining' },
//   { id: 'city_03', name: 'Busan', temp: 26, humidity: 65, status: 'Cloudy' },
// ])
const weatherList = ref([
  { id: 'city_01', name: 'Seoul' },
  { id: 'city_02', name: 'Tokyo' },
  { id: 'city_03', name: 'Shanghai' },
  { id: 'city_04', name: 'New York' },
  { id: 'city_05', name: 'Los Angeles' },
  { id: 'city_06', name: 'London' },
  { id: 'city_07', name: 'Paris' },
  { id: 'city_08', name: 'Berlin' },
  { id: 'city_09', name: 'Moscow' },
  { id: 'city_10', name: 'Sydney' },
])

const getchWeather = async () => {
  for (const city of weatherList.value) {
    try {
      const response = await getCurrentWeather(city.name)
      console.log(`Weather data for ${city.name}:`, response.data)
      city.temp = response.data.main.temp.toFixed(1)
      city.humidity = response.data.main.humidity
      city.status = response.data.weather[0].main
    } catch (error) {
      console.error(`Failed to fetch weather data for ${city.name}:`, error)
    }
  }
}

onMounted(() => {
  getchWeather()
})

const searchQuery = ref('')
const selectedCityInfo = ref('BEAT THE WEATHER!')
const isLoading = ref(false)

// search city besides the initial list
const searchWeather = async () => {
  if (!searchQuery.value.trim()) return

  try {
    isLoading.value = true
    const response = await getCurrentWeather(searchQuery.value)
    const data = response.data

    const newCity = {
      id: `city_${weatherList.value.length + 1}`,
      name: data.name,
      temp: data.main.temp.toFixed(1),
      humidity: data.main.humidity,
      status: data.weather[0].main,
    }

    const exists = weatherList.value.find(
      (city) => city.name.toLocaleLowerCase() === newCity.name.toLocaleLowerCase(),
    )
    if (!exists) {
      weatherList.value.push(newCity)
      selectedCityInfo.value = `${newCity.name} JOINED THE WEATHER MONSTER!`
    } else {
      selectedCityInfo.value = `${newCity.name} ALREADY EXISTS!`
    }
  } catch (error) {
    console.error('Error fetching weather data:', error)
  } finally {
    isLoading.value = false
  }
}

watch(selectedCityInfo, (n, o) => {
  console.log(`${o} -> ${n}`)
})

watchEffect(() => {
  console.log(searchQuery.value)
})

const filteredWeatherList = computed(() => {
  if (!searchQuery.value.trim()) return weatherList.value

  return weatherList.value.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.value.toLowerCase()),
  )
})

const handleSelectCard = (city) => {
  selectedCityInfo.value = `You choose the ${city.name}!`
}

const showDetail = (cityName) => {
  const city = weatherList.value.find((item) => item.name === cityName)

  router.push('/weather/' + city.name)
}
</script>

<template>
  <div class="dashboard-wrapper">
    <BaseDashboardCard>
      <template #title> <i class="fa-solid fa-spinner"></i> Select Your City </template>

      <SearchBar
        :search-query="searchQuery"
        @update-query="searchQuery = $event"
        @search="searchWeather"
      />
    </BaseDashboardCard>

    <BaseDashboardCard>
      <template #title> Current Weather </template>

      <WeatherCard
        v-for="item in filteredWeatherList"
        :key="item.id"
        :city="item"
        @select-card="handleSelectCard"
        @click-detail="showDetail"
      />

      <p v-if="filteredWeatherList.length === 0">No matching cities.</p>
    </BaseDashboardCard>

    <div class="status-bar">
      {{ selectedCityInfo }}
    </div>
  </div>
</template>

<style scoped>
.dashboard-wrapper {
  display: grid;
  gap: 20px;
}

.status-bar {
  padding: 15px;
  background: #354d7d;
  color: white;
  text-align: center;
}
</style>
