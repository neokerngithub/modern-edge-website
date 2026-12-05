import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/site/Hero";
import { Section } from "@/components/site/Section";

import { ServicesGrid } from "@/components/site/ServicesGrid";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { ProcessHub } from "@/components/site/ProcessTimelines";
import { Founders } from "@/components/site/Founders";
import { Testimonials } from "@/components/site/Testimonials";
import { ContactBlock } from "@/components/site/ContactBlock";


const HOME_TITLE =
  "Modern Edge Architects & Engineers | Architecture, Engineering & Property Valuation Nepal";
const HOME_DESC =
  "Modern Edge Architects & Engineers provides construction services, certified property valuation, architecture, structural & civil engineering, DPR preparation and related consultancy services in Nepal.";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESC },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://modernedge.com.np/" },
      { name: "twitter:title", content: HOME_TITLE },
      { name: "twitter:description", content: HOME_DESC },
    ],
    links: [{ rel: "canonical", href: "https://modernedge.com.np/" }],
  }),
});

function HomePage() {
  return (
    <>
      <Hero />

      {/* About preview */}
      <Section
        id="about"
        index="01 — About"
        eyebrow="The practice"
        title={
          <>
            A multidisciplinary engineering
            <span className="block text-ink-muted italic font-normal">
              consultancy for Nepal.
            </span>
          </>
        }
      >
        <div className="grid gap-12 lg:gap-x-8 lg:gap-y-0 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 min-w-0">
            <div className="relative rounded-[20px] border border-hairline bg-surface p-10 md:p-14">
              <div className="eyebrow">Modern Edge</div>
              <div className="mt-6 font-serif text-3xl md:text-4xl leading-tight text-primary">
                Architects, engineers,<br />valuers &amp; builders.
              </div>
              <p className="mt-5 text-[15px] leading-[1.75] text-ink-muted">
                From the first consultation to site decisions and final documentation,
                our directors bring design, engineering and practical project experience together.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-8 border-t border-hairline pt-8">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-ink">
                    Technical leadership
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">Direct access to our experienced directors.</p>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-ink">
                    Coordinated delivery
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">Design and engineering under one accountable team.</p>
                </div>
              </div>

              <div className="mt-10 flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-ink-muted">
                <span>Studio · Duhabi</span>
                <span className="h-px flex-1 mx-6 bg-hairline" />
                <span>Branch · Biratnagar</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 lg:pl-8">
            <p className="max-w-prose text-lg md:text-xl leading-[1.55] tracking-[-0.005em] text-ink">
              Modern Edge Architects &amp; Engineers Pvt. Ltd. is a
              multidisciplinary engineering consultancy delivering construction,
              property valuation, architecture, structural & civil engineering and interior
              &amp; landscape design under one accountable team.
            </p>
            <p className="mt-6 max-w-prose text-[15px] leading-[1.75] text-ink-muted">
              Modern Edge was established in 2024 by two experienced technical professionals with nearly two decades of combined experience, driven by technical rigour, integrity, and a commitment to high-quality engineering delivery.
            </p>

            <div className="mt-8 border-t border-hairline">
              <div className="flex gap-4 border-b border-hairline py-5">
                <span className="pt-0.5 text-xs text-primary" aria-hidden>01</span>
                <div className="min-w-0">
                  <h3 className="font-sans text-sm font-semibold tracking-normal">Direct Partner Accountability</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">Our directors lead technical decisions across design, engineering and valuation, keeping responsibility clear throughout your engagement.</p>
                </div>
              </div>
              <div className="flex gap-4 border-b border-hairline py-5">
                <span className="pt-0.5 text-xs text-primary" aria-hidden>02</span>
                <div className="min-w-0">
                  <h3 className="font-sans text-sm font-semibold tracking-normal">Disciplined Documentation</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">Drawings, reports and project records are prepared with care for applicable requirements, supporting informed decisions and coordinated delivery.</p>
                </div>
              </div>
            </div>

            <Link to="/about" className="link-underline mt-9">
              Read the full story <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </div>

      </Section>

      {/* Services */}
      <Section
        id="services"
        className="bg-surface"
        index="02 — Services"
        eyebrow="What we do"
        title={
          <>
            Eight core services.
            <span className="block text-ink-muted italic font-normal">
              Two signature practices.
            </span>
          </>
        }
        intro="Construction Services and Property Valuation anchor the practice — supported by architecture, structural & civil engineering, municipal drawings, DPR preparation, interior, exterior & landscape design and EIA / IEE. Our multidisciplinary team brings these services together under one professional practice."
      >
        <ServicesGrid />
      </Section>

      {/* Why choose us */}
      <Section
        id="why"
        index="03 — Why Modern Edge"
        eyebrow="Our approach"
        title="Precision, trust and disciplined delivery."
        intro="What sets our practice apart in Nepal's architecture and engineering landscape — built on technical expertise, accurate documentation and long-term client relationships."
      >
        <WhyChooseUs />
      </Section>

      {/* Process */}
      <Section
        id="process"
        className="bg-surface"
        index="04 — Process"
        eyebrow="How we work"
        title="Three workflows. One standard of excellence."
        intro="Every engagement — construction, valuation, or interior, exterior & landscape — follows a structured, transparent workflow from consultation to handover."
      >
        <ProcessHub />
      </Section>

      {/* Founders */}
      <Section
        id="founders"
        index="05 — Leadership"
        eyebrow="Meet our founders"
        title="The directors behind Modern Edge."
        intro="The directors bring nearly two decades of combined professional experience across property valuation, construction, engineering and project management."
      >
        <Founders />
      </Section>

      {/* Google Reviews */}
      <Section
        id="reviews"
        className="bg-surface"
        index="06 — What our clients say"
        eyebrow="Google reviews"
        title="What our clients say on Google."
        intro="Ratings and reviews published on our official Google Business Profile."
      >
        <Testimonials />
      </Section>

      {/* Contact */}
      <Section
        id="contact"
        index="07 — Contact"
        eyebrow="Get in touch"
        title="Start a conversation."
        intro="Consultations, valuations and project inquiries — we respond within one business day."
      >
        <ContactBlock />
      </Section>
    </>
  );
}

