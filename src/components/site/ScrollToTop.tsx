import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { shouldShowScrollTop } from "@/lib/scroll-top";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setVisible(shouldShowScrollTop(window.scrollY, document.documentElement.scrollHeight, window.innerHeight));
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-2 z-30 h-10 w-10 rounded-full border-hairline bg-card/90 text-ink-muted shadow-card transition-[opacity,transform] duration-300 hover:text-ink motion-reduce:transition-none md:right-4 ${visible ? "translate-y-0 opacity-75 hover:opacity-100 focus-visible:opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}
    >
      <ArrowUp aria-hidden="true" />
    </Button>
  );
}