<script setup>
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()

defineProps({
  city: {
    type: Object,
    required: true,
  },
})

defineEmits(['select-card', 'click-detail'])
</script>

<template>
  <div class="weather-card" @click="$emit('select-card', city)">
    <h4>
      {{ city.name }}
      <i class="fa-solid fa-arrow-right"></i>
      {{ city.status }}
    </h4>
    <p>
      Temperature:
      {{ configStore.convertTemperature(city.temp) }}
      {{ configStore.unitLabel }}
    </p>
    <p>Humidity: {{ city.humidity }}%</p>

    <!-- if 25°C or higher, show "Heat Fire" badge, else show "Cool Age" badge -->
    <span v-if="city.temp >= 25" class="badge hot">
      <i class="fa-solid fa-fire"></i>
      Heat Fire
      <i class="fa-solid fa-fire"></i>
    </span>

    <span v-else class="badge cool">
      <i class="fa-solid fa-snowflake"></i>
      Cool Age
      <i class="fa-solid fa-snowflake"></i>
    </span>

    <button class="btn-detail" @click.stop="$emit('click-detail', city.name, city.status, $event)">
      DETAIL
    </button>
  </div>
</template>

<style scoped>
.weather-card {
  position: relative;
  margin-top: 16px;
  padding: 18px;
  border: 4px solid #25345e;
  background: #d9f2ff;
  box-shadow: 5px 5px 0 #6395af;
  transition:
    transform 80ms steps(2),
    box-shadow 80ms steps(2);
}

.weather-card:nth-of-type(even) {
  background: #e8f7d5;
  box-shadow: 5px 5px 0 #85a663;
}

.weather-card:hover {
  transform: translate(-2px, -2px);
  box-shadow: 7px 7px 0 #25345e;
}

.weather-card:active {
  transform: translate(4px, 4px);
  box-shadow: 1px 1px 0 #25345e;
}

.weather-card h4 {
  margin: 0 0 8px;
  color: #25345e;
  font-size: 1.05rem;
}

.weather-card p {
  margin: 0 0 14px;
}

.badge {
  display: inline-block;
  padding: 6px 9px;
  border: 3px solid #25345e;
  color: #fff;
  font-size: 0.78rem;
  font-weight: 700;
}

.badge.hot {
  background: #e85d4f;
}

.badge.cool {
  background: #4f91d9;
}

.btn-detail {
  float: right;
  padding: 7px 12px;
  border: 3px solid #25345e;
  border-radius: 0;
  color: #25345e;
  background: #ffd45f;
  box-shadow: 3px 3px 0 #25345e;
  font-weight: 700;
}

.btn-detail:hover {
  background: #ffe591;
}

.btn-detail:active {
  transform: translate(3px, 3px);
  box-shadow: none;
}

@media (max-width: 560px) {
  .weather-card {
    display: flow-root;
  }

  .btn-detail {
    float: none;
    display: block;
    width: 100%;
    margin-top: 14px;
  }
}
</style>
