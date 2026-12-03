import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { ServicesGrid } from "@/components/site/ServicesGrid";
import { ProcessTimelines } from "@/components/site/ProcessTimelines";
import { PageHeader } from "@/components/site/PageHeader";

const SERVICES_TITLE =
  "Services — Construction, Architecture, Engineering & Property Valuation | Nepal";

const SERVICES_DESC =
  "Eight core services under one roof: construction, property valuation, architecture, structural & civil engineering, municipal drawings, DPR, interior, exterior & landscape design and EIA / IEE — across Nepal.";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: SERVICES_TITLE },
      { name: "description", content: SERVICES_DESC },
      { property: "og:title", content: SERVICES_TITLE },
      { property: "og:description", content: SERVICES_DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://modernedge.com.np/services" },
      { name: "twitter:title", content: SERVICES_TITLE },
      { name: "twitter:description", content: SERVICES_DESC },
    ],
    links: [{ rel: "canonical", href: "https://modernedge.com.np/services" }],
  }),
});

function ServicesPage() {
  return (
    <>
      <PageHeader
        index="02 / Services"
        breadcrumb="Services"
        eyebrow="What we do"
        title={
          <>
            Eight core services.
            <span className="block text-ink-muted italic font-normal">
              Two signature practices.
            </span>
          </>
        }
        intro="From concept design and municipal approval through structural works, finishing and handover — our multidisciplinary team brings these services together under one professional practice. Construction Services and Property Valuation anchor the practice."
        meta={
          <div className="text-[11px] uppercase tracking-[0.24em] text-ink-muted space-y-2">
            <div>Residential · Commercial</div>
            <div>Industrial · Institutional</div>
            <div className="text-primary">Nepal-wide</div>
          </div>
        }
      />

      <Section className="pt-14 md:pt-20">
        <ServicesGrid />
      </Section>

      <Section
        className="bg-surface"
        index="03 / Process"
        eyebrow="How we deliver"
        title="Structured workflows for every engagement."
        intro="Three transparent processes tailored to construction, valuation and interior & exterior work — designed for predictable delivery."
      >
        <ProcessTimelines />
      </Section>
    </>
  );
}
