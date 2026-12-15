import { describe, it, expect } from "vitest";
import { validateTotal } from "../../src/utils";

describe("validateTotal", () => {
  it("to'g'ri qiymatlar uchun xatolik bermasligi kerak", () => {
    expect(() => validateTotal(100, 10)).not.toThrow();
  });

  it("total 0 bo'lsa xatolik bermasligi kerak", () => {
    expect(() => validateTotal(0, 10)).not.toThrow();
  });

  it("total manfiy bo'lsa xatolik berishi kerak", () => {
    expect(() => validateTotal(-1, 10)).toThrow();
  });

  it("limit 0 bo'lsa xatolik berishi kerak", () => {
    expect(() => validateTotal(100, 0)).toThrow();
  });

  it("limit manfiy bo'lsa xatolik berishi kerak", () => {
    expect(() => validateTotal(100, -5)).toThrow();
  });

  it("total kasr son bo'lsa xatolik berishi kerak", () => {
    expect(() => validateTotal(10.5, 5)).toThrow();
  });

  it("limit kasr son bo'lsa xatolik berishi kerak", () => {
    expect(() => validateTotal(100, 2.5)).toThrow();
  });
});
