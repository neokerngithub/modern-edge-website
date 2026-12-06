import { test, expect } from "bun:test";
import { createConsultationUrl, CONSULTATION_SERVICES, CONSULTATION_CONTACTS, shouldUseConsultationSheet } from "./consultation.ts";

test("desktop consultations go to Contact rather than the WhatsApp sheet", () => {
  expect(shouldUseConsultationSheet(1036, false)).toBe(false);
  expect(shouldUseConsultationSheet(1440, false)).toBe(false);
});

test("mobile and touch tablets retain the consultation bottom sheet", () => {
  expect(shouldUseConsultationSheet(390, true)).toBe(true);
  expect(shouldUseConsultationSheet(820, true)).toBe(true);
  expect(shouldUseConsultationSheet(1024, true)).toBe(true);
});

test("Samir's direct-call number follows Kiran's", () => {
  expect(CONSULTATION_CONTACTS.map(({ name, phone }) => ({ name, phone }))).toEqual([
    { name: "Kiran", phone: "+9779852059599" },
    { name: "Samir", phone: "+9779767784543" },
  ]);
});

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
    const url = createConsultationUrl("A & B", service, "Duhabi #6", "Site advice");
    const description = service === "Other" ? "Other — Site advice" : service;
    expect(new URL(url ?? "https://invalid.example").searchParams.get("text")).toContain(`• Name: A & B\n• Service: ${description}\n• Location: Duhabi #6`);
  }
});

test("Other requires a specific inquiry before WhatsApp handoff", () => {
  expect(createConsultationUrl("Anish", "Other", "Duhabi")).toBeNull();
  expect(createConsultationUrl("Anish", "Other", "Duhabi", "   ")).toBeNull();
});

test("Other includes trimmed inquiry details in the WhatsApp draft", () => {
  const url = createConsultationUrl("Anish", "Other", "Duhabi", "  Site inspection & repair advice?  ");
  expect(url).not.toBeNull();
  expect(new URL(url ?? "https://invalid.example").searchParams.get("text")).toContain("• Service: Other — Site inspection & repair advice?");
});

test("switching from Other to a standard service excludes the custom inquiry", () => {
  const url = createConsultationUrl("Anish", "Architecture", "Duhabi", "Old custom inquiry");
  const message = new URL(url ?? "https://invalid.example").searchParams.get("text");
  expect(message).toContain("• Service: Architecture\n");
  expect(message).not.toContain("Old custom inquiry");
});