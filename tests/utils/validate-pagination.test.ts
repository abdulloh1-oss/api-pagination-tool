import { describe, it, expect } from "vitest";
import { validatePagination } from "../../src/utils";

describe("validatePagination", () => {
  it("togri qiymatlar uchun xatolik bermasligi kerak", () => {
    expect(() => validatePagination(1, 10)).not.toThrow();
  });

  it("page 0 bo'lsa xatolik berishi kerak", () => {
    expect(() => validatePagination(0, 10)).toThrow();
  });

  it("limit 0 bo'lsa xatolik berishi kerak", () => {
    expect(() => validatePagination(1, 0)).toThrow();
  });

  it("page manfiy bo'lsa xatolik berishi kerak", () => {
    expect(() => validatePagination(-1, 10)).toThrow();
  });

  it("limit manfiy bo'lsa xatolik berishi kerak", () => {
    expect(() => validatePagination(1, -5)).toThrow();
  });

  it("page kasr son bo'lsa xatolik berishi kerak", () => {
    expect(() => validatePagination(1.5, 10)).toThrow();
  });

  it("limit kasr son bo'lsa xatolik berishi kerak", () => {
    expect(() => validatePagination(1, 2.5)).toThrow();
  });
});
