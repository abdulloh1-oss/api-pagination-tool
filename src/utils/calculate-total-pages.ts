import { validateTotal } from "./validate-total";

export function calculateTotalPages(total: number, limit: number) {
  validateTotal(total, limit);
  return Math.ceil(total / limit);
}
