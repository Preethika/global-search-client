import type { IArticleRepository } from '../../domain/repositories/IArticleRepository';
import type { SearchResponse } from '../../domain/entities/Article.ts';
import { apiClient } from '../api/apiClient';
import { 
  // GET_ARTICLE,
  // GET_ARTICLE_SUGGESTIONS,
   GET_SEARCH_RESULTS,
   } from '../../constants.ts';

export class ArticleRepository implements IArticleRepository {
    
    async getSearchResults(searchText: string, page: number, limit: number): Promise<SearchResponse> {
        const params = new URLSearchParams({
          q: searchText,
          page: String(page),
          limit: String(limit)
        });
        const results = await apiClient.get<{
        success: boolean;
        data: SearchResponse
        }>(`${GET_SEARCH_RESULTS}?${params.toString()}`);
        return results.data;
    }

}