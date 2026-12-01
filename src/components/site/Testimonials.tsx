import { Star, ExternalLink, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";

const REVIEWS_URL =
  "https://www.google.com/maps/place/Modern+Edge+Architects+And+Engineers+Pvt.+Ltd./@26.5622764,87.2795168,18z/data=!3m1!4b1!4m6!3m5!1s0x39ef73000c701611:0x4933fb4fa8b43ffb!8m2!3d26.562275!4d87.2802605!16s%2Fg%2F11lcttpltj";
const WRITE_REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJERFwDABz7zkR-z-0qE_7M0k";

// Selected reviews transcribed verbatim from client-supplied Google screenshots.
// These are curated quotations, not an automatically synchronized review feed.
type Review = {
  author: string;
  rating: number;
  localGuide?: boolean;
  translated?: boolean;
  text: string;
};

const REVIEWS: Review[] = [
  {
    author: "Gauri Mandal",
    rating: 5,
    text: "Excellent service from start to finish! They handled my property valuation for a bank home loan, house design, and construction. Their all-in-one service made everything convenient and hassle-free. A professional and reliable team that I highly recommend!",
  },
  {
    author: "Khalid Hussain",
    rating: 5,
    translated: true,
    text: "I am very grateful to have been able to get all kinds of modern facilities related to mapping and construction from Experience Civil Engineer 🙏",
  },
  {
    author: "Sandeep Pokharel",
    rating: 5,
    localGuide: true,
    text: "They're a top choice for anyone looking for modern, environmentally conscious architecture and engineering.",
  },
  {
    author: "Saurav Koirala",
    rating: 5,
    localGuide: true,
    text: "Brilliant young minds very insightful and talented.",
  },
  {
    author: "Paras Lawati",
    rating: 5,
    text: "If you are searching for the best. You are in the perfect place. These guys won't make you feel regret.",
  },
  {
    author: "rabin shrestha",
    rating: 5,
    localGuide: true,
    text: "energetic young engineers & architects trying to do some good work in the engineering field.",
  },
];

function GoogleG({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          size={16}
          aria-hidden="true"
          className={i < Math.round(value) ? "fill-rating text-rating" : "text-hairline"}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-6 items-start">
      {/* Rating summary card */}
      <div className="lg:col-span-5 min-w-0">
        <div className="rounded-[24px] border border-hairline bg-card p-8 md:p-10 shadow-card">
          <div className="flex items-center gap-3">
            <GoogleG className="h-7 w-7" />
            <div className="text-[11px] uppercase tracking-[0.24em] text-ink-muted">
              Google Business Profile
            </div>
          </div>

          <div className="mt-8 flex items-end gap-3">
            <div className="font-serif text-[64px] leading-none tracking-[-0.02em] text-ink">
              5.0
            </div>
            <div className="pb-2">
              <Stars value={5} />
              <div className="mt-1 text-[12px] text-ink-muted">
                Google rating
              </div>
            </div>
          </div>

          <p className="mt-8 text-[14px] leading-[1.7] text-ink-muted">
            See what our clients say on Google — in their own words.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button asChild className="interactive-press h-auto whitespace-normal rounded-full bg-inverse px-5 py-3 text-[13px] text-inverse-foreground hover:bg-primary hover:text-primary-foreground">
            <a
              href={REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              View all reviews on Google <ExternalLink size={13} />
            </a>
            </Button>
            <Button asChild variant="outline" className="interactive-press h-auto whitespace-normal rounded-full border-hairline bg-transparent px-5 py-3 text-[13px] text-ink hover:border-ink hover:bg-surface hover:text-ink">
            <a
              href={WRITE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <PenLine size={13} /> Write a review
            </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Reviews column */}
      <div className="lg:col-span-7 min-w-0">
          <div className="grid gap-5 sm:grid-cols-2">
            {REVIEWS.map((r) => (
              <article
                key={r.author}
                aria-label={`Google review by ${r.author}`}
                className="flex min-w-0 flex-col rounded-[20px] border border-hairline bg-card p-6 shadow-card transition-colors duration-300 motion-reduce:transition-none hover:border-primary/40 md:p-7"
              >
                <div className="flex items-center justify-between">
                  <Stars value={r.rating} />
                  <GoogleG className="h-4 w-4 opacity-80" />
                </div>
                <blockquote className="mt-5 flex-1 text-[14px] leading-[1.7] text-ink">
                  <p>“{r.text}”</p>
                  {r.translated && <p className="mt-3 text-[11px] text-ink-muted">Translated by Google from Nepali</p>}
                </blockquote>
                <div className="mt-6 border-t border-hairline pt-4 text-[12px] text-ink-muted">
                  <p className="font-medium text-ink">{r.author}</p>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                    <span>{r.localGuide ? "Local Guide" : "Google review"}</span>
                    <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" aria-label={`Read reviews on Google, including ${r.author}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-primary">
                      View on Google <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
      </div>
    </div>
  );
}
