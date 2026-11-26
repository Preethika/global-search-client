<script setup lang="ts">
import { selectedArticle } from '../composables/useSelectedArticle'

const article = selectedArticle

</script>

<template>
  <div class="article-page">
    <h1>Article Details</h1>

    <div class="article-card">
      <h2>{{ article?.title }}</h2>

      <div class="article-field">
        <label>ID</label>
        <p>{{ article?.id }}</p>
      </div>

      <div class="article-field">
        <label>Title</label>
        <p>{{ article?.title }}</p>
      </div>

      <div class="article-field">
        <label>Description</label>
        <p>{{ article?.description }}</p>
      </div>

      <div class="article-field">
        <label>Path</label>
        <p>{{ article?.path }}</p>
      </div>

      <div class="article-field">
        <label>URL</label>
        <p>{{ article?.url }}</p>
      </div>

      <div class="article-field">
        <label>Status</label>
        <p>{{ article?.status }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.article-page {
  max-width: 800px;
  margin: 30px auto;
  padding: 20px;
}

.article-card {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 24px;
  background: white;
}

.article-card h2 {
  margin-bottom: 24px;
}

.article-field {
  margin-bottom: 18px;
}

.article-field label {
  font-size: 13px;
  color: #777;
  font-weight: 600;
}

.article-field p {
  margin: 5px 0 0;
  font-size: 15px;
  word-break: break-word;
}
</style>