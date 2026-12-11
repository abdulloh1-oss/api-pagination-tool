import { describe, it, expect } from "vitest";
import { calculateOffset } from "../../src/utils";

describe("calculateOffset", () => {
it("ikkinchi sahifada offset 10 bo'lishi kerak", () => {
  expect(calculateOffset(2, 10)).toBe(10);
});

it("uchinchi sahifada offset 10 bo'lishi kerak", () => {
  expect(calculateOffset(3, 5)).toBe(10);
});

it("beshinchi sahifada offset 80 bo'lishi kerak", () => {
  expect(calculateOffset(5, 20)).toBe(80);
});

it("page 0 bo'lsa xatolik berishi kerak", () => {
  expect(() => calculateOffset(0, 10)).toThrow();
});

it("limit 0 bo'lsa xatolik berishi kerak", () => {
  expect(() => calculateOffset(2, 0)).toThrow();
});

it("page kasr son bo'lsa xatolik berishi kerak", () => {
  expect(() => calculateOffset(1.5, 10)).toThrow();
});

it("limit manfiy bo'lsa xatolik berishi kerak", () => {
  expect(() => calculateOffset(2, -5)).toThrow();
});
});
