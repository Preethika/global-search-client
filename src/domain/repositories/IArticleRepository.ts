import type { SearchResponse } from '../entities/Article';

export interface IArticleRepository {
    getSearchResults(searchText: string, page: number, limit: number): Promise<SearchResponse>;
} 

// export interface SuggestionsApiResponse {
//   success: boolean
//   data: {
//     success: boolean
//     query: string
//     suggestions: Suggestion[]
//   }
// }
