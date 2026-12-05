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

export function createConsultationUrl(name: string, service: string, location: string) {
  if (!name.trim() || !location.trim() || !CONSULTATION_SERVICES.some((item) => item === service)) {
    return null;
  }
  const message = [
    "Hello Modern Edge Architects & Engineers Pvt. Ltd.,",
    "",
    "I would like to request a consultation:",
    `• Name: ${name.trim()}`,
    `• Service: ${service}`,
    `• Location: ${location.trim()}`,
    "",
    "Looking forward to discussing the project.",
  ].join("\n");
  return `https://wa.me/9779852059599?text=${encodeURIComponent(message)}`;
}