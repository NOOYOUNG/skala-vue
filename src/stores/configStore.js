import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useConfigStore = defineStore('config', () => {
  const temperatureUnit = ref('C')

  // temprature unit toggle function
  function toggleUnit() {
    if (temperatureUnit.value === 'C') {
      temperatureUnit.value = 'F'
    } else {
      temperatureUnit.value = 'C'
    }
  }

  // temprature conversion function
  function convertTemperature(celsius) {
    if (temperatureUnit.value === 'C') {
      return celsius
    }

    // celsius to fahrenheit conversion
    return ((celsius * 9) / 5 + 32).toFixed(1)
  }

  const unitLabel = computed(() => {
    return temperatureUnit.value === 'C' ? '°C' : '°F'
  })

  return {
    temperatureUnit,
    unitLabel,
    toggleUnit,
    convertTemperature,
  }
})
