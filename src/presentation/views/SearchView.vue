<script setup lang="ts">
import { ref, watch } from 'vue'
import SearchInput from '../components/SearchInput.vue'
import SearchResults from '../components/SearchResults.vue'

import { useSearchResults } from '../composables/useSearchResults'
const searchQuery = ref('')

const {
  searchResults,
  isLoading: isSearchLoading,
  errorMessage: searchError,
  search
} = useSearchResults()


let debounceTimer: ReturnType<typeof setTimeout> | undefined

watch(searchQuery, (newValue) => {
  clearTimeout(debounceTimer)

  const query = newValue.trim()

 if (query.length <= 3) {
  searchResults.value = []
   searchError.value = ''
  return
}

  debounceTimer = setTimeout(() => {
    search(query)
  }, 300)
})


</script>

<template>
  <div class="search-page">
    <h2>Global search</h2>

    <SearchInput v-model="searchQuery" /> 
      
     <div class="search-results-container">
   
    <SearchResults
     v-if="searchQuery.trim().length > 3"
      :results="searchResults"
      :isLoading="isSearchLoading"
      :errorMessage="searchError"
    />
    </div>
  </div>

</template>

<style scoped>
.search-results-container {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}
</style>
