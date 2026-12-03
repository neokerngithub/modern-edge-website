import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { ContactBlock } from "@/components/site/ContactBlock";
import { PageHeader } from "@/components/site/PageHeader";

const CONTACT_TITLE =
  "Contact Modern Edge — Consultations, Valuations & Projects | Nepal";
const CONTACT_DESC =
  "Speak with Modern Edge Architects & Engineers. Offices in Duhabi (Sunsari) and Biratnagar (Morang), Nepal. Consultations, property valuations and project inquiries welcome.";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: CONTACT_TITLE },
      { name: "description", content: CONTACT_DESC },
      { property: "og:title", content: CONTACT_TITLE },
      { property: "og:description", content: CONTACT_DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://modernedge.com.np/contact" },
      { name: "twitter:title", content: CONTACT_TITLE },
      { name: "twitter:description", content: CONTACT_DESC },
    ],
    links: [{ rel: "canonical", href: "https://modernedge.com.np/contact" }],
  }),
});

function ContactPage() {
  return (
    <>
      <PageHeader
        index="04 / Contact"
        breadcrumb="Contact"
        eyebrow="Get in touch"
        title={
          <>
            Let's build something
            <span className="block text-ink-muted italic font-normal">
              extraordinary together.
            </span>
          </>
        }
        intro="Consultations, property valuations and project inquiries — our team responds within one business day."
        meta={
          <div className="text-[11px] uppercase tracking-[0.24em] text-ink-muted space-y-2">
            <div><a href="tel:+9779852059599" className="hover:text-primary transition-colors">+977 98520 59599</a></div>
            <div><a href="tel:+9779767784543" className="hover:text-primary transition-colors">+977 97677 84543</a></div>
            <div className="text-primary">Sun – Fri · 10:00 AM – 5:30 PM</div>
          </div>
        }
      />

      <Section className="pt-14 md:pt-20">
        <ContactBlock />
      </Section>
    </>
  );
}
