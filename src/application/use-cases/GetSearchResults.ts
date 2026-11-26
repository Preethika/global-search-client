
import type { IArticleRepository } from "../../domain/repositories/IArticleRepository";

export class GetSearchResultsUseCase {
  constructor(private articleRepository: IArticleRepository) {}

  async execute(query: string, page: number = 1, limit: number = 10) {
    const res = await this.articleRepository.getSearchResults(query, page, limit);
   
    return res;
  }
}
