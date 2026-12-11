function calculateOffset(page: number, limit: number) {
  if (
    !Number.isInteger(page) ||
    !Number.isInteger(limit) ||
    !Number.isFinite(page) ||
    !Number.isFinite(limit) ||
    page < 1 ||
    limit < 1
  )
    throw Error("Xatolik bor");
  return (page - 1) * limit;
}
