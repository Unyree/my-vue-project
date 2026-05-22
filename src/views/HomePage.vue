<template>
  <div class="page-container">
    <Header />
    <main class="content">
      <HelloWorld msg="Добро пожаловать на главную страницу!" />
      <p>Здесь может быть ваша реклама.</p>
    </main>
    <Footer />
  </div>
</template>

<script>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import HelloWorld from '@/components/HelloWorld.vue'

export default {
  name: 'HomePage',
  components: {
    Header,
    Footer,
    HelloWorld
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
</style>
