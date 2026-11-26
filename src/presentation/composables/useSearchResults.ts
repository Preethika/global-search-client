import { ref } from 'vue'
import type {  Article } from '../../domain/entities/Article'
import { getSearchResultsUseCase } from '../../di/searchDependencies'

export function useSearchResults() {
  const searchResults = ref<Article[]>([])

  const isLoading = ref(false)
  const errorMessage = ref('')
  // const pagination = ref<SearchPagination | null>(null)
  const currentQuery = ref('')

  async function search(query: string, page: number = 1) {
    const trimmedQuery = query.trim()
     if (trimmedQuery.length <= 3) {
    return
  }

    currentQuery.value = trimmedQuery
    isLoading.value = true
    errorMessage.value = ''

    try {
      const response = await getSearchResultsUseCase.execute(trimmedQuery, page, 20 )
      searchResults.value = response.data
      // pagination.value = response.pagination

    } catch (error) {

      errorMessage.value = 'Unable to load search results'
      searchResults.value = []
      // pagination.value = null

    } finally {
      isLoading.value = false
    }
  }

  return {
    searchResults,
    isLoading,
    errorMessage,
    // pagination,
    currentQuery,
    search
  }
}