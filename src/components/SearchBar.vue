<script setup>
import { computed, ref } from "vue";
import { useCatalog } from "../stores/catalog";
const c = useCatalog();

const inputRef = ref(null);
const showPanel = computed(() => c.openSuggest && c.suggestions.length);

function onInput(e) {
  c.q = e.target.value;
  c.openSuggest = true;
}
function pickSuggestion(text) {
  c.q = text;
  c.openSuggest = false;
  inputRef.value?.blur();
}
</script>

<template>
  <div class="search">
    <input
      ref="inputRef"
      :value="c.q"
      @input="onInput"
      placeholder="搜尋角色名稱 / tag（復活、專注…）"
    />
    <button class="primary">開始搜索</button>

    <div v-if="showPanel" class="panel">
      <div v-for="s in c.suggestions" :key="s" class="item" @click="pickSuggestion(s)">
        {{ s }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.search {
  position: relative;
  width: 840px;
  display: flex;
}
input {
  flex: 1;
  padding: 14px 16px;
  border-radius: 36px 0 0 36px;
  border: 1px solid #b7b7b0;
  background: #f7f7ec;
  font-size: 18px;
}
button.primary {
  padding: 0 18px;
  border-radius: 0 36px 36px 0;
  background: #6aa7cb;
  color: #fff;
  font-weight: 700;
  border: 1px solid #6aa7cb;
}
.panel {
  position: absolute;
  top: 48px;
  left: 0;
  right: 0;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 12px;
  max-height: 320px;
  overflow: auto;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
}
.item {
  padding: 12px 16px;
  border-top: 1px solid #eee;
  cursor: pointer;
}
.item:first-child {
  border-top: none;
}
.item:hover {
  background: #f7fbff;
}
</style>
