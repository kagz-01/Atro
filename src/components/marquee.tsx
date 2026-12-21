import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: React.ReactNode;
  speed?: number;
  className?: string;
  pauseOnHover?: boolean;
  paused?: boolean;
  direction?: "left" | "right";
};

export function Marquee({
  children,
  speed = 40,
  className,
  pauseOnHover = true,
  paused = false,
  direction = "left",
}: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentWidth, setContentWidth] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!contentRef.current) return;
    const observer = new ResizeObserver(() => {
      if (contentRef.current) {
        setContentWidth(contentRef.current.offsetWidth / 2);
      }
    });
    observer.observe(contentRef.current);
    return () => observer.disconnect();
  }, []);

  const duration = contentWidth > 0 ? Math.max(8, contentWidth / speed) : 30;
  const dir = direction === "left" ? "normal" : "reverse";
  const isPaused = paused || (pauseOnHover && isHovered);

  return (
    <div
      ref={containerRef}
      className={cn("overflow-hidden", className)}
      onMouseEnter={() => pauseOnHover && setIsHovered(true)}
      onMouseLeave={() => pauseOnHover && setIsHovered(false)}
    >
      <div
        ref={contentRef}
        className="flex w-max motion-reduce:[animation-play-state:paused]"
        style={{
          animationName: "marquee",
          animationDuration: `${duration}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          animationDirection: dir,
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}

export function TestimonialMarquee({
  reviews,
}: {
  reviews?: { quote: string; author: string; role: string }[];
} = {}) {
  const [paused, setPaused] = useState(false);
  const testimonials =
    reviews && reviews.length > 0
      ? reviews
      : [
    {
      quote:
        "Having the BOQ and weekly progress photos in one place kept our family build disciplined from foundation to finishes.",
      author: "Wanjiku M.",
      role: "Residential Build · Kiambu",
    },
    {
      quote:
        "Managing from London worked because every Friday update listed what was completed, what was planned, and what needed a decision.",
      author: "David K.",
      role: "Diaspora Client · United Kingdom",
    },
    {
      quote:
        "Bringing cost planning into the design stage early prevented us from committing to drawings we could not fund.",
      author: "Sarah N.",
      role: "Commercial Fit-Out · Nairobi",
    },
    {
      quote:
        "Clear milestone certificates and documented variations made it straightforward for our board to approve each stage.",
      author: "James O.",
      role: "Institutional Committee · Mombasa",
    },
    {
      quote:
        "From site assessment to snagging and handover records, every assumption and instruction stayed traceable.",
      author: "Grace W.",
      role: "Homeowner · Karen",
    },
    {
      quote:
        "Reconfiguring our workspace with phased scheduling kept operations moving while the interior fit-out was completed.",
      author: "Peter M.",
      role: "Office Renovation · Nairobi",
    },
  ];

  return (
    <section aria-labelledby="client-perspectives-heading" className="border-y border-line/60 bg-paper py-14 md:py-16">
      <div className="mx-auto mb-8 flex max-w-[1400px] flex-col justify-between gap-4 px-6 sm:flex-row sm:items-end sm:px-8 md:px-12 lg:px-16">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy">
            Client perspectives · Illustrative examples
          </p>
          <h2 id="client-perspectives-heading" className="mt-2 font-display text-[1.9rem] text-maroon md:text-[2.4rem]">
            How clarity and documentation show up on a project.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/65">
            Representative feedback themes illustrating how local, diaspora and institutional clients
            use ATRO’s reporting and milestone controls. Verified, attributed reviews are published
            only with explicit client permission.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <Link
            to="/verify"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-burgundy hover:text-maroon"
          >
            How to verify us
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? "Resume scrolling client perspectives" : "Pause scrolling client perspectives"}
            className="grid size-9 place-items-center rounded-full border border-ink/15 bg-white text-maroon transition-colors hover:border-maroon/40 hover:bg-cream"
          >
            {paused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
          </button>
        </div>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent sm:w-28" />
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent sm:w-28" />

        <Marquee speed={28} pauseOnHover paused={paused}>
          <div className="flex gap-5 px-3">
            {testimonials.map((t, i) => (
              <article
                key={i}
                className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-line/60 bg-cream p-6 transition-all duration-300 hover:border-gold/40 hover:shadow-card sm:w-[360px]"
              >
                <div>
                  <p className="text-sm leading-relaxed text-ink/80">“{t.quote}”</p>
                </div>
                <div className="mt-5 border-t border-line/50 pt-4">
                  <p className="text-sm font-medium text-maroon">{t.author}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </article>
            ))}
          </div>
        </Marquee>
      </div>
    </section>
  );
}

export function LogoMarquee() {
  const logos = [
    { name: "Nairobi County", icon: "🏛️" },
    { name: "KEBS Certified", icon: "✅" },
    { name: "Architects Assoc.", icon: "📐" },
    { name: "Green Building", icon: "🌿" },
    { name: "Quality Assured", icon: "⭐" },
    { name: "Safety First", icon: "🛡️" },
  ];

  return (
    <Marquee speed={20} pauseOnHover={false} className="py-8">
      <div className="flex items-center gap-12 px-6">
        {logos.map((l, i) => (
          <div key={i} className="flex items-center gap-3 text-muted/60 hover:text-maroon transition-colors duration-300">
            <span className="text-2xl">{l.icon}</span>
            <span className="text-[11px] uppercase tracking-[0.16em] font-medium whitespace-nowrap">{l.name}</span>
          </div>
        ))}
      </div>
    </Marquee>
  );
}
