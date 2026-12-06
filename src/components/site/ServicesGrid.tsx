import {
  Compass,
  Ruler,
  Building2,
  Sofa,
  TreePine,
  FileSignature,
  
  ClipboardCheck,
  BadgeCheck,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { StaggerReveal } from "./Reveal";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

/**
 * Twin signature practices — equal visual weight.
 * Property Valuation covers residential to institutional assets;
 * Construction Services delivers end-to-end execution.
 */
const SIGNATURE: [Service, Service] = [
  {
    icon: Building2,
    title: "Construction Services",
    description:
      "End-to-end construction with disciplined project management, transparent costing and quality control — from site mobilization and structural works through finishing, styling and handover under one accountable team.",
  },
  {
    icon: BadgeCheck,
    title: "Property Valuation",
    description:
      "Certified property assessments prepared to rigorous technical and statutory standards. Bank-empaneled property valuation across Koshi Province, alongside nationwide property valuation for student visa & embassy documentation, and NFRS (Nepal Financial Reporting Standards) industrial asset valuation across Nepal.",
  },
];

export const CORE_SERVICES: Service[] = [
  { icon: Sofa, title: "Interior, Exterior & Landscape Design",
    description: "Integrated interior, exterior, and landscape design, precisely crafted to reflect your lifestyle and elevate your architecture." },
  { icon: Compass, title: "Architecture",
    description: "Innovative, functional design balancing aesthetics, sustainability and your vision — for residential, commercial and institutional projects." },
  { icon: Ruler, title: "Structural & Civil Engineering",
    description: "Reliable and precise engineering grounded in structural integrity, earthquake-resistant design and long-term performance." },
  { icon: FileSignature, title: "Municipal Drawings",
    description: "Regulation-compliant drawings prepared for municipal approval, sanctioning and permit workflows across local authorities." },
  { icon: ClipboardCheck, title: "DPR Preparation",
    description: "Detailed Project Reports covering technical, financial and design aspects — supporting funding decisions and disciplined execution." },
  { icon: TreePine, title: "EIA / IEE",
    description: "Rigorous environmental assessment and compliance. Accurate documentation for seamless approvals. Delivering sustainable outcomes from start to finish." },
];

export function ServicesGrid() {
  return (
    <div className="space-y-6">
      {/* Twin signature practices — equal visual weight */}
      <StaggerReveal className="grid gap-6 md:grid-cols-2">
        {SIGNATURE.map((s, i) => {
          const Icon = s.icon;
          return (
            <article
              key={s.title}
               className="group interactive-card relative overflow-hidden rounded-[20px] bg-inverse text-inverse-foreground"
            >
              <div
                aria-hidden
                className={`absolute inset-0 ${
                  i === 0
                    ? "bg-[radial-gradient(circle_at_88%_15%,oklch(0.45_0.19_262/0.55),transparent_60%)]"
                    : "bg-[radial-gradient(circle_at_12%_100%,oklch(0.45_0.19_262/0.5),transparent_55%)]"
                }`}
              />
              <div className="relative flex h-full flex-col p-7 sm:p-10 lg:p-12 min-h-[400px] md:min-h-[440px]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-[11px] text-white/70 tabular-nums tracking-[0.22em] uppercase">
                      Signature Practice · 0{i + 1}
                    </span>
                    <span aria-hidden className="h-px w-8 bg-white/25" />
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white/90">
                    <Icon size={20} strokeWidth={1.4} aria-hidden />
                  </div>
                </div>

                <h3 className="mt-12 font-display font-light text-3xl lg:text-[44px] leading-[1.1] tracking-normal text-inverse-foreground">
                  {s.title}
                </h3>
                <p className="mt-5 flex-1 max-w-md text-[14.5px] leading-[1.7] text-inverse-foreground/70">
                  {s.description}
                </p>
                <span className="mt-6 inline-flex min-h-8 items-center gap-1.5 self-start rounded-full border border-inverse-foreground/25 px-3.5 py-1.5 text-[11px] uppercase tracking-normal text-inverse-foreground/90">
                  {i === 1 ? "Empaneled with 8 BFIs · View details" : "View construction details"}
                  <ArrowUpRight size={13} className="shrink-0" aria-hidden />
                </span>
              </div>
              {i === 0 && (
                <Link
                  to="/services/construction"
                  aria-label="Construction Services — view details"
                  className="absolute inset-0 z-10 rounded-[20px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                />
              )}
              {i === 1 && (
                <Link
                  to="/services/property-valuation"
                  aria-label="Property Valuation — view details"
                  className="absolute inset-0 z-10 rounded-[20px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                />
              )}
            </article>
          );
        })}
      </StaggerReveal>

      {/* Remaining core services */}
      <StaggerReveal className="grid gap-px bg-hairline border border-hairline rounded-[20px] overflow-hidden md:grid-cols-2 lg:grid-cols-3">
        {CORE_SERVICES.map((s, i) => {
          const Icon = s.icon;
          const idx = String(i + 3).padStart(2, "0");
          return (
            <article
              key={s.title}
               className="group interactive-card relative bg-card p-9 md:p-10"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-md border border-hairline text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors duration-500">
                  <Icon size={20} strokeWidth={1.5} aria-hidden />
                </div>
                <span className="font-display text-xs text-ink-muted tabular-nums tracking-[0.14em]">
                  {idx}
                </span>
              </div>
              <h3 className="mt-8 text-xl md:text-[22px] font-display font-medium tracking-[-0.01em] text-ink">
                {s.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-ink-muted">
                {s.description}
              </p>
              {s.title.startsWith("Interior") && (
                <Link
                  to="/services/interior-exterior-landscape"
                  aria-label={`${s.title} — view details`}
                  className="absolute inset-0 z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                />
              )}
            </article>
          );
        })}
      </StaggerReveal>
    </div>
  );
}
