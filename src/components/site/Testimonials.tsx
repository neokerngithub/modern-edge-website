import { useEffect, useRef, useState } from "react";
import { Star, ExternalLink, PenLine, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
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
    author: "Prabin Koirala",
    rating: 5,
    text: "Thanks to Modern Edge Artitechs and Engineers, Their expertise, guidance, and support were invaluable throughout the process. Their innovative approach transformed my vision into reality.",
  },
  {
    author: "Gauri Mandal",
    rating: 5,
    text: "Excellent service from start to finish! They handled my property valuation for a bank home loan, house design, and construction. Their all-in-one service made everything convenient and hassle-free. A professional and reliable team that I highly recommend!",
  },
  {
    author: "Anish Adhikari",
    rating: 5,
    text: "Really impressed with the quality of work and professionalism. The construction design was well planned, and the valuation was clear and reliable. Great communication and excellent service from start to finish. Definitely recommended!",
  },
  {
    author: "Binam Ghimire",
    rating: 5,
    text: "Professional service and accurate valuation. Happy with the experience.",
  },
  {
    author: "Sana Farha",
    rating: 5,
    text: "Professional Engineers and Builders. Happy with municipal drawing works and supervision",
  },
  {
    author: "Sabir",
    rating: 5,
    text: "They did a fantastic job of designing and construction for my project.. definitely the best one i can recommend.",
  },
  {
    author: "Abhishek mandal",
    rating: 5,
    text: "Highly recommended for Building Drawing and Construction.",
  },
  {
    author: "Sisam Niroula",
    rating: 5,
    text: "These guys are true professionals. From the initial meeting and drawings crews were amazing. I’d 100% recommend using them for any project!",
  },
  {
    author: "Sahil Raj Thakuri",
    rating: 5,
    text: "I needed as build drawing of my house modern edge architect & engineering provide timely and professional service.",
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
  const [slide, setSlide] = useState({ active: 0, previous: -1, direction: 1, cycle: 0 });
  const { active, previous, direction, cycle } = slide;
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const sliderRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const advance = (direction: number) => setSlide((current) => ({
    active: (current.active + direction + REVIEWS.length) % REVIEWS.length,
    previous: current.active,
    direction,
    cycle: current.cycle + 1,
  }));
  const autoplay = !paused && !hovered && !focused && !touching && !reducedMotion && inView && pageVisible;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(preference.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    preference.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? false), { threshold: 0.2 });
    if (sliderRef.current) observer.observe(sliderRef.current);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const progress = progressRef.current?.animate(
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      { duration: 5000, easing: "linear", fill: "forwards" },
    );
    const timer = window.setTimeout(() => advance(1), 5000);
    return () => { window.clearTimeout(timer); progress?.cancel(); };
  }, [autoplay, cycle]);

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-6 items-start">
      {/* Rating summary card */}
      <div className="lg:col-span-5 min-w-0">
        <div className="rounded-[24px] border border-hairline bg-card p-6 md:p-7 shadow-card">
          <div className="flex items-center gap-3">
            <GoogleG className="h-7 w-7" />
            <div className="text-[11px] uppercase tracking-[0.24em] text-ink-muted">
              Google Business Profile
            </div>
          </div>

          <div className="mt-5 flex items-end gap-3">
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

          <p className="mt-5 text-[14px] leading-[1.7] text-ink-muted">
            See what our clients say on Google — in their own words.
          </p>

          <div className="mt-5 flex flex-col sm:flex-row gap-3">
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
      <div
        ref={sliderRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Client testimonials"
        className="lg:col-span-7 min-w-0"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          if (touch) touchStart.current = { x: touch.clientX, y: touch.clientY };
          setTouching(true);
        }}
        onTouchEnd={(event) => {
          const touch = event.changedTouches[0];
          const start = touchStart.current;
          if (touch && start) {
            const dx = touch.clientX - start.x;
            const dy = touch.clientY - start.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) advance(dx < 0 ? 1 : -1);
          }
          touchStart.current = null;
          setTouching(false);
        }}
        onTouchCancel={() => { touchStart.current = null; setTouching(false); }}
      >
          <div className="grid overflow-hidden rounded-[20px]" aria-live={autoplay ? "off" : "polite"}>
            {REVIEWS.map((r, index) => (
              <article
                key={`${r.author}-${cycle}`}
                aria-label={`Google review by ${r.author}`}
                aria-hidden={index !== active}
                inert={index !== active}
                data-slide={index === active ? "active" : index === previous ? "previous" : "hidden"}
                data-direction={direction === 1 ? "forward" : "backward"}
                data-animate={cycle > 0 && !reducedMotion}
                className={`testimonial-slide col-start-1 row-start-1 flex min-w-0 flex-col rounded-[20px] border border-hairline bg-card p-6 shadow-card md:p-7 ${index === active ? "z-10" : "pointer-events-none"}`}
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
          <div className="mt-4 h-0.5 overflow-hidden bg-hairline" aria-hidden="true">
            <div ref={progressRef} className="h-full origin-left scale-x-0 bg-primary" />
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" aria-label="Previous review" title="Previous review" onClick={() => advance(-1)} className="rounded-full text-ink-muted"><ChevronLeft aria-hidden="true" /></Button>
              <span className="w-12 text-center text-xs tabular-nums text-ink-muted">{active + 1} / {REVIEWS.length}</span>
              <Button variant="ghost" size="icon" aria-label="Next review" title="Next review" onClick={() => advance(1)} className="rounded-full text-ink-muted"><ChevronRight aria-hidden="true" /></Button>
            </div>
            <Button variant="ghost" size="icon" aria-label={paused || reducedMotion ? "Play reviews" : "Pause reviews"} title={paused || reducedMotion ? "Play reviews" : "Pause reviews"} aria-pressed={paused} onClick={() => { setPaused(!paused && !reducedMotion); if (reducedMotion) setReducedMotion(false); }} className="rounded-full text-ink-muted">
              {paused || reducedMotion ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            </Button>
          </div>
      </div>
    </div>
  );
}
