<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCurrentWeather } from '@/api/weather.js'
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
const router = useRouter()
const route = useRoute()

// const weatherList = [
//   {
//     id: 'city_01',
//     name: 'Seoul',
//     temp: 28,
//     humidity: 60,
//     status: 'Sunny',
//   },
//   {
//     id: 'city_02',
//     name: 'Suwon',
//     temp: 24,
//     humidity: 70,
//     status: 'Raining',
//   },
//   {
//     id: 'city_03',
//     name: 'Busan',
//     temp: 26,
//     humidity: 65,
//     status: 'Cloudy',
//   },
// ]

const city = ref(null)
const isLoading = ref(true)
const cityNameText = ref('')
const isTyping = ref(false)

const typeText = (text) => {
  cityNameText.value = ''
  isTyping.value = true

  let index = 0

  const timer = setInterval(() => {
    cityNameText.value += text[index]
    index++

    if (index >= text.length) {
      clearInterval(timer)
      isTyping.value = false
    }
  }, 180)
}

onMounted(async () => {
  try {
    const cityName = route.params.cityId
    const response = await getCurrentWeather(cityName)

    city.value = {
      name: response.data.name,
      temp: response.data.main.temp,
      humidity: response.data.main.humidity,
      windSpeed: response.data.wind.speed,
      rain: response.data.rain ? response.data.rain['1h'] : 0,
      status: response.data.weather[0].main,
    }

    setTimeout(() => {
      typeText(city.value.name)
    }, 500)
  } catch (error) {
    console.error('Error fetching weather data:', error)
  } finally {
    isLoading.value = false
  }
  // const cityId = route.params.cityId
  // city.value = weatherList.find((item) => item.id === cityId)

  // if (city.value) {
  //   setTimeout(() => {
  //     typeText(city.value.name)
  //   }, 500)
  // }
})
</script>

<template>
  <div v-if="isLoading" class="detail-wrapper">
    <p>Loading data...</p>
  </div>

  <div v-else-if="city">
    <div class="detail-wrapper">
      <div class="detail-card">
        <h2>WEATHER INFORMATION</h2>

        <h1 class="city-name">
          {{ cityNameText }}
          <span v-if="isTyping" class="cursor">▌</span>
        </h1>

        <div v-if="!isTyping && cityNameText" class="weather-info">
          <p>
            <i class="fa-solid fa-thermometer-half"></i> Temperature :
            {{ configStore.convertTemperature(city.temp.toFixed(1)) }}
            {{ configStore.unitLabel }}
          </p>
          <p><i class="fa-solid fa-tint"></i> Humidity : {{ city.humidity }}%</p>
          <p><i class="fa-solid fa-wind"></i> Wind Speed : {{ city.windSpeed }} m/s</p>
          <p><i class="fa-solid fa-cloud-rain"></i> Rain(1hr) : {{ city.rain }} mm</p>
          <p><i class="fa-solid fa-cloud-sun"></i> Status : {{ city.status }}</p>

          <button class="btn-home" @click="router.push('/')">Home</button>
        </div>
      </div>
    </div>
  </div>

  <div v-else>
    <div class="detail-wrapper">
      <div class="notfound-detail">
        <h2>WEATHER MONSTER LOST!</h2>
      </div>

      <p>The city you are looking for does not exist.</p>

      <button class="btn-home" @click="router.go(-1)">Back</button>
    </div>
  </div>
</template>

<style scoped>
.detail-wrapper {
  margin-top: 40px;
  text-align: center;
}

.detail-wrapper h2 {
  margin-bottom: 10px;
}

.detail-card {
  width: 520px;
  margin: 0 auto;
  padding: 35px 40px;
  border: 5px solid #25345e;
  background: #fffdf2;
  box-shadow: 8px 8px 0 #84a3b8;
  animation: cardAppear 0.5s steps(5);
}

.notfound-detail h2 {
  margin-bottom: 10px;
  color: #e85d4f;
}

.city-name {
  margin: 40px 0;
  font-size: 48px;
  color: #25345e;
  letter-spacing: 5px;

  min-height: 60px;
}

.cursor {
  animation: blink 0.5s infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

.weather-info {
  animation: fadeUp 0.6s ease;
}

.weather-info p {
  margin: 14px 0;
  color: #25345e;
  font-size: 18px;
}

.btn-home {
  display: block;
  margin: 30px auto 0;
  padding: 8px 18px;
  border: 3px solid #25345e;
  background: #ffd45f;
  color: #25345e;
  font-weight: 700;
  box-shadow: 3px 3px 0 #25345e;
}

.btn-home:hover {
  background: #ffe591;
}

.btn-home:active {
  transform: translate(3px, 3px);
  box-shadow: none;
}

@keyframes flash {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.15;
  }
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
