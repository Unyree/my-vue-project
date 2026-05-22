<template>
  <div class="page-container">
    <Header />
    <main class="content">
      <h2>Страница с Options API</h2>
      <p>Счётчик: {{ counter }}</p>
      <button @click="increment">+1</button>
      <button @click="decrement">-1</button>
      <p>Текущее время: {{ currentTime }}</p>
    </main>
    <Footer />
  </div>
</template>

<script>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'

export default {
  name: 'OptionsPage',
  components: {
    Header,
    Footer
  },
  data() {
    return {
      counter: 0,
      currentTime: ''
    }
  },
  methods: {
    increment() {
      this.counter++
    },
    decrement() {
      this.counter--
    },
    updateTime() {
      this.currentTime = new Date().toLocaleTimeString()
    }
  },
  mounted() {
    this.updateTime()
    // Обновляем время каждую секунду
    setInterval(() => {
      this.updateTime()
    }, 1000)
  }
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