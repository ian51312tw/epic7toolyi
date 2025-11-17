<script setup>
import { useCatalog } from "../stores/catalog";
const c = useCatalog();
</script>

<template>
  <ul class="news">
    <li v-for="n in c.news.slice(0, 5)" :key="n.id">
      <div class="date">{{ n.date }}</div>
      <div class="title">{{ n.title }}</div>
    </li>
    <a class="more" href="#">看更多…</a>
  </ul>
</template>

<style scoped>
.news {
  list-style: none;
  padding: 0;
  margin: 0;
}
.news li {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #d9d9d0;
}
.date {
  width: 120px;
  color: #666;
}
.title {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.more {
  display: inline-block;
  margin-top: 8px;
  color: #6aa7cb;
}
</style>
