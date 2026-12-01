import { useEffect, useRef, useState } from "react";
import { countAtProgress, formatCount } from "@/lib/count-up";

export function CountUp({
  value,
  digits = 1,
  suffix = "",
  suffixClassName,
}: {
  value: number;
  digits?: number;
  suffix?: string;
  suffixClassName?: string;
}) {
  // Render the real value on the server and before hydration, including without JS.
  const [current, setCurrent] = useState(value);
  const element = useRef<HTMLSpanElement>(null);
  const completed = useRef(false);
  const finalLabel = `${formatCount(value, digits)}${suffix}`;

  useEffect(() => {
    const node = element.current;
    if (!node || completed.current) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    let frame = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting) || completed.current) return;
      completed.current = true;
      observer.disconnect();
      if (motion.matches) return;
      const started = performance.now();
      setCurrent(0);
      const tick = (now: number) => {
        const progress = Math.min((now - started) / 1300, 1);
        setCurrent(countAtProgress(value, progress));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });

    const finish = () => {
      if (!motion.matches) return;
      cancelAnimationFrame(frame);
      observer.disconnect();
      completed.current = true;
      setCurrent(value);
    };
    observer.observe(node);
    motion.addEventListener("change", finish);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", finish);
    };
  }, [value]);

  return (
    <span ref={element} aria-label={finalLabel} className="inline-grid tabular-nums">
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {finalLabel}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {formatCount(current, digits)}<span className={suffixClassName}>{suffix}</span>
      </span>
    </span>
  );
}