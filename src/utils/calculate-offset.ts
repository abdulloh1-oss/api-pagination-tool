import { validatePagination } from "./validate-pagination";

export function calculateOffset(page: number, limit: number) {
  validatePagination(page, limit);
  return (page - 1) * limit;
}
