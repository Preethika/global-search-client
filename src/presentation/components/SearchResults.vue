<script setup lang="ts">
import type { Article } from '../../domain/entities/Article'
import {useRouter} from 'vue-router'
import {selectedArticle} from '../composables/useSelectedArticle'

const router = useRouter()

defineProps<{
  results: Article[]
  isLoading: boolean
  errorMessage: string
}>()

function openArticle(article: Article) {
    selectedArticle.value = article

  router.push(`/articles/${article.id}`)
}


</script>

<template>
  <div class="search-results">
 <h3>Articles</h3>
    <p v-if="isLoading">
      Loading search results...
    </p>

    <p v-else-if="errorMessage" class="error">
      {{ errorMessage }}
    </p>

    <p v-else-if="results.length === 0">
      No articles found.
    </p>

    <div v-else class="results-list">

      <div
        v-for="article in results"
        :key="article.id"
        class="result-item"
         @click="openArticle(article)"
      >
      <div class="left">
        <p class="result-title">{{ article.title }}</p>

        <p>{{ article.path }}</p>

</div>
<div class="right">
        <span class="arrow">></span>
      </div></div>

    </div>
  </div>
</template>

<style scoped>
 
.right {
    display: flex;
    align-items: center;
    justify-content: center;   
} 
.arrow {
  font-size: 20px;
  /* font-weight: bold; */
  color: #333;
  margin-left: 10px;
}
.search-results {
  margin-top: 20px;
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 20px;
  width: 45%;
 
}

.results-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.result-item {
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
}
.result-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
  color: black;
}
.result-item h3 {
  margin: 0 0 8px;
}

.result-item p {
  margin: 0 0 12px;
  color: #666;
}

.result-meta {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
}

.status {
  text-transform: capitalize;
  font-weight: 600;
}

.status.published {
  color: green;
}

.status.draft {
  color: orange;
}

.error {
  color: red;
}
</style>