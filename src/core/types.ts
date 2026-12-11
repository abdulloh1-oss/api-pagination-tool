export interface PaginationResult {
  items: T[];
  page: number;
  total: number;
  limit: number;
  totalPages: number;
}
