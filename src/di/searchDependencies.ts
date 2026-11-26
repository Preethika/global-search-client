import { ArticleRepository } from "../infrastructure/repositories/ArticleRepository";
import { GetSearchResultsUseCase } from "../application/use-cases/GetSearchResults";

const articleRepository = new ArticleRepository();

export const getSearchResultsUseCase = new GetSearchResultsUseCase(articleRepository);