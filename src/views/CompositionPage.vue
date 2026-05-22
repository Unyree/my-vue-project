<template>
  <div class="page-container">
    <Header />
    <main class="content">
      <h2>Страница с Composition API (script setup)</h2>
      <p>Счётчик: {{ counter }}</p>
      <button @click="increment">+1</button>
      <button @click="decrement">-1</button>
      <p>Случайное число: {{ randomNumber }}</p>
      <button @click="generateRandom">Сгенерировать</button>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'

// Реактивные переменные
const counter = ref(0)
const randomNumber = ref(Math.random())

// Функции
const increment = () => {
  counter.value++
}
const decrement = () => {
  counter.value--
}
const generateRandom = () => {
  randomNumber.value = Math.random()
}
</script>

<style scoped>
.page-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.content {
  flex: 1;
  padding: 20px;
  text-align: center;
}
button {
  margin: 0 8px;
  padding: 6px 12px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background-color: #369f6e;
}
</style>