<template>
  <div class="home-page">
    <div class="content">
      <h1 class="title">Shop</h1>
      <p class="description">
        Этот фронт был сделан только для визуальной демонстрации корректности API в backend задании.
        Целью этого сайта не является показать навыки верстки и т.д. и т.п. 
        Это было завайбкожено за 4 часа - не больше.
      </p>
      <p class="subtitle">
        (любишь фронтендить - люби и версточку пилить)
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: white;
}

.content {
  text-align: center;
  max-width: 600px;
}

.title {
  font-size: 2.5rem;
  font-weight: 700;
  color: black;
  margin-bottom: 24px;
  line-height: 1.2;
}

.description {
  font-size: 1.1rem;
  line-height: 1.6;
  color: black;
  margin-bottom: 20px;
  text-align: justify;
}

.subtitle {
  font-size: 1rem;
  color: black;
  margin-bottom: 30px;
  font-style: italic;
}

@media (max-width: 768px) {
  .content {
    padding: 24px;
    margin: 16px;
  }
  
  .title {
    font-size: 2rem;
  }
  
  .description {
    font-size: 1rem;
  }
}
</style>
