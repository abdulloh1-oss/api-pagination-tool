import { describe, it, expect } from "vitest";
import { calculateTotalPages } from "../../src/utils";

describe("calculate-total-pages", () => {
  it("total 0 bo'lsa 0 qaytarishi kerak", () => {
    expect(calculateTotalPages(0, 10)).toBe(0);
  });

  it("total 10 va limit 5 bo'lsa 2 qaytarishi kerak", () => {
    expect(calculateTotalPages(10, 5)).toBe(2);
  });

  it("total 12 va limit 5 bo'lsa 3 qaytarishi kerak", () => {
    expect(calculateTotalPages(12, 5)).toBe(3);
  });

  it("total 23 va limit 5 bo'lsa 5 qaytarishi kerak", () => {
    expect(calculateTotalPages(23, 5)).toBe(5);
  });

  it("total 100 va limit 30 bo'lsa 4 qaytarishi kerak", () => {
    expect(calculateTotalPages(100, 30)).toBe(4);
  });

  it("total manfiy bo'lsa xatolik berishi kerak", () => {
    expect(() => calculateTotalPages(-1, 10)).toThrow();
  });

  it("limit 0 bo'lsa xatolik berishi kerak", () => {
    expect(() => calculateTotalPages(10, 0)).toThrow();
  });
});
