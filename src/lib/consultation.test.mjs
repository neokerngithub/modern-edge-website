import { test, expect } from "bun:test";
import { createConsultationUrl, CONSULTATION_SERVICES } from "./consultation.ts";

test("three-field inquiry includes the client's name, selected service and project location", () => {
  const url = createConsultationUrl(" Anish ", "Property Valuation", " Biratnagar ");
  expect(url).not.toBeNull();
  const parsed = new URL(url ?? "https://invalid.example");
  expect(parsed.origin + parsed.pathname).toBe("https://wa.me/9779852059599");
  expect(parsed.searchParams.get("text")).toContain("• Name: Anish\n• Service: Property Valuation\n• Location: Biratnagar");
});

test("all three intake fields are required before WhatsApp handoff", () => {
  expect(createConsultationUrl(" ", "Construction Services", "Duhabi")).toBeNull();
  expect(createConsultationUrl("Anish", "", "Duhabi")).toBeNull();
  expect(createConsultationUrl("Anish", "Construction Services", " ")).toBeNull();
});

test("every offered service can be handed off without losing punctuation", () => {
  for (const service of CONSULTATION_SERVICES) {
    const url = createConsultationUrl("A & B", service, "Duhabi #6");
    expect(new URL(url ?? "https://invalid.example").searchParams.get("text")).toContain(`• Name: A & B\n• Service: ${service}\n• Location: Duhabi #6`);
  }
});