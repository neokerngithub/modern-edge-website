import { test, expect } from "bun:test";
import { countAtProgress, formatCount } from "./count-up.ts";

test("valuation counter progresses from zero to 200 without overshooting", () => {
  expect(countAtProgress(200, 0)).toBe(0);
  expect(countAtProgress(200, 0.5)).toBe(175);
  expect(countAtProgress(200, 1)).toBe(200);
  expect(countAtProgress(200, 2)).toBe(200);
});

test("counter formatting preserves the two-digit service and office counts", () => {
  expect(formatCount(0, 2)).toBe("00");
  expect(formatCount(8, 2)).toBe("08");
  expect(formatCount(2, 2)).toBe("02");
});