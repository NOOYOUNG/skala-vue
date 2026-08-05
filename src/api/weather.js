import axios from 'axios'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

const weatherApi = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
})

export const getCurrentWeather = async (cityName) => {
  return weatherApi.get('/weather', {
    params: {
      q: cityName,
      appid: API_KEY,
      units: 'metric',
    },
  })
}
