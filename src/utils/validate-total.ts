export function validateTotal(total: number, limit: number): void {
  if (
    !Number.isInteger(total) ||
    !Number.isInteger(limit) ||
    !Number.isFinite(total) ||
    !Number.isFinite(limit) ||
    total < 0 ||
    limit < 1
  )
    throw Error("Validatsiyada xatolik bor");
}
