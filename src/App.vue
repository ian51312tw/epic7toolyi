<script setup>
import SearchBar from './components/SearchBar.vue'
import NewsList from './components/NewsList.vue'
// import TagFilters from './components/TagFilters.vue'
// import SkillGrid from './components/SkillGrid.vue'
// import Results from './components/Results.vue'
import { useCatalog } from './stores/catalog'

const catalog = useCatalog()
catalog.bootstrap() // 載入 JSON、建索引
</script>

<template>
  <div class="home">
    <!-- 頂部搜尋 -->
    <header class="hero">
      <SearchBar />
    </header>

    <main class="container">
      <section class="news">
        <h3>更新訊息（轉自 stove）</h3>
        <NewsList />
      </section>

      <section class="bigText">
        <h1 class="welcome">歡迎來到 epic7 工具網<br/>今天要找什麼呢？</h1>
      </section>
    </main>

    <!-- 圖鑑區：三組標籤 + 核取方塊 -->
    <section class="illustration">
      <h2>圖鑑區</h2>
      <!-- <TagFilters />
      <SkillGrid />
      <Results /> -->
    </section>
  </div>
</template>

<style scoped>
.home { background:#efefe3; min-height:100vh;}
.container { width: 1200px; margin: 0 auto; }
.hero { padding: 24px 0; display:flex; justify-content:center; }
.welcome { font-size: 38px; font-weight: 800; line-height: 1.2; }
.illustration { margin-top: 32px; }
main.container { display:grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: start; }
</style>
