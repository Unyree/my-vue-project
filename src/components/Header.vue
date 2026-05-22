<template>
  <header class="app-header">
    <h1>Моё Vue-приложение</h1>
    <nav>
      <router-link to="/">Главная</router-link> |
      <router-link to="/options">Options API</router-link> |
      <router-link to="/composition">Composition API</router-link>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  background-color: #2c3e50;
  color: white;
  padding: 16px;
  text-align: center;
}
.app-header nav a {
  color: white;
  margin: 0 8px;
  text-decoration: none;
}
.app-header nav a.router-link-active {
  font-weight: bold;
  text-decoration: underline;
}
</style>