export type Article = {
    id: string;
    title: string;
    description?: string;
    path: string;
    url: string;
    status: 'draft' | 'published';
};

// export interface SearchPagination {
//   page: number
//   limit: number
//   totalRecords: number
//   totalPages: number
// }

export interface SearchResponse {
  success: boolean
  query: string
  type: string
  // pagination: SearchPagination
  data: Article[]
}
