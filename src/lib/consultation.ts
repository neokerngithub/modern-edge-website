export function shouldUseConsultationSheet(viewportWidth: number, coarsePointer: boolean) {
  return viewportWidth < 1024 || coarsePointer;
}

export const CONSULTATION_CONTACTS = [
  { name: "Kiran", phone: "+9779852059599", display: "+977 98520 59599" },
  { name: "Samir", phone: "+9779767784543", display: "+977 97677 84543" },
] as const;

export const CONSULTATION_SERVICES = [
  "Construction Services",
  "Property Valuation",
  "Architecture",
  "Structural & Civil Engineering",
  "Municipal Drawings",
  "DPR Preparation",
  "Interior, Exterior & Landscape Design",
  "EIA / IEE",
  "Other",
] as const;

export function createConsultationUrl(name: string, service: string, location: string, details = "") {
  if (!name.trim() || !location.trim() || !CONSULTATION_SERVICES.some((item) => item === service)) {
    return null;
  }
  if (service === "Other" && !details.trim()) return null;
  const serviceDescription = service === "Other" ? `Other — ${details.trim()}` : service;
  const message = [
    "Hello Modern Edge Architects & Engineers Pvt. Ltd.,",
    "",
    "I would like to request a consultation:",
    `• Name: ${name.trim()}`,
    `• Service: ${serviceDescription}`,
    `• Location: ${location.trim()}`,
    "",
    "Looking forward to discussing the project.",
  ].join("\n");
  return `https://wa.me/9779852059599?text=${encodeURIComponent(message)}`;
}