export function validatePagination(page: number, limit: number): void {
  if (
    !Number.isInteger(page) ||
    !Number.isInteger(limit) ||
    !Number.isFinite(page) ||
    !Number.isFinite(limit) ||
    page < 1 ||
    limit < 1
  )
    throw Error("Validatsiyada xatolik bor");
}
