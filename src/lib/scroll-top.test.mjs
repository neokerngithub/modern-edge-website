import { test, expect } from "bun:test";
import { shouldShowScrollTop } from "./scroll-top.ts";

test("back-to-top reveals at one third of the scrollable page", () => {
  expect(shouldShowScrollTop(599, 2400, 600)).toBe(false);
  expect(shouldShowScrollTop(600, 2400, 600)).toBe(true);
});

test("back-to-top stays hidden when the page cannot scroll", () => {
  expect(shouldShowScrollTop(0, 600, 600)).toBe(false);
});