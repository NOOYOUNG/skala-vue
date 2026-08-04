<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="notfound-wrapper">
    <h1>404</h1>

    <h2>Page Not Found</h2>

    <p>존재하지 않는 페이지입니다.</p>

    <button class="btn-home" @click="router.push('/')">Main</button>
  </div>
</template>

<style>
.notfound-wrapper {
  margin-top: 40px;
  text-align: center;
}

.notfound-wrapper h1 {
  margin-bottom: 10 px;
  color: #e85d4f;
}

.notfound-wrapper h2 {
  margin-bottom: 10px;
  color: #25345e;
}

.notfound-wrapper p {
  margin-top: 30px;
  color: #25345e;
}
</style>
