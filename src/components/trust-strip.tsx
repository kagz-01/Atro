import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import { useRevealOnScroll } from "@/hooks/use-reveal";
import { ARTICLES, PROCESS_STEPS, PROJECTS, SERVICE_CATEGORIES, SERVICES, ZONES } from "@/lib/site";
import { cn } from "@/lib/utils";

type CounterProps = {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
};

export function AnimatedCounter({ end, suffix = "", prefix = "", duration = 2000, className }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}{count}{suffix}
    </span>
  );
}

const DOSSIER_PILLARS = [
  {
    code: "01",
    title: "Scope & BOQ discipline",
    body: "Measured quantities, stated assumptions and clear exclusions before construction commits.",
    to: "/tools/boq-generator",
    linkLabel: "Draft BOQ worksheet",
  },
  {
    code: "02",
    title: "Dated site evidence",
    body: "Stage photographs, inspection notes and decision logs recorded in one project history.",
    to: "/projects",
    linkLabel: "View project records",
  },
  {
    code: "03",
    title: "Certified stage payments",
    body: "Instalments tied to documented progress, formal invoices and reconciled receipts.",
    to: "/fees",
    linkLabel: "Fees & payment terms",
  },
  {
    code: "04",
    title: "Local & diaspora oversight",
    body: "Nairobi studio coordination with timezone-aware reporting and scoped Project Circle access.",
    to: "/diaspora",
    linkLabel: "Building from abroad",
  },
] as const;

/**
 * Architectural warm-stone dossier band replacing a generic ticker strip.
 * Anchors ATRO's identity around documented scope, evidence, payments and oversight.
 */
export function PracticeDossier({
  kicker = "Practice & safeguards",
  title = "Accountability built into the project record.",
  body = `Across ${ZONES.length} published coverage zones and an ${PROCESS_STEPS.length}-stage delivery sequence, ATRO keeps scope, costs, site records and client approvals in one traceable place.`,
}: {
  kicker?: string;
  title?: string;
  body?: string;
} = {}) {
  return (
    <section
      aria-label="How ATRO structures accountability"
      className="border-b border-[#d7cab7] bg-[#ede4d8] py-10 sm:py-12 md:py-14"
    >
      <div className="mx-auto grid max-w-[1400px] gap-8 px-6 sm:px-8 md:px-12 lg:grid-cols-[0.42fr_0.58fr] lg:items-start lg:gap-12 lg:px-16">
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-burgundy sm:text-[11px]">
              {kicker}
            </p>
            <h2 className="mt-2 font-display text-2xl leading-[1.06] text-maroon sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/70">{body}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#d7cab7] pt-4">
            <Link
              to="/verify"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-maroon hover:text-burgundy"
            >
              Verify registers &amp; safeguards
              <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
            <Link
              to="/zones"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-burgundy hover:text-maroon"
            >
              Check county coverage
              <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {DOSSIER_PILLARS.map((pillar) => (
            <Link
              key={pillar.code}
              to={pillar.to}
              className="group flex flex-col justify-between rounded-2xl border border-[#d7cab7] bg-[#f9f5ee] p-4 transition-colors hover:border-maroon/35 hover:bg-white sm:p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-gold">
                    {pillar.code}
                  </span>
                  <ArrowUpRight
                    className="size-3.5 text-maroon/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-maroon"
                    aria-hidden
                  />
                </div>
                <h3 className="mt-2 font-display text-lg text-maroon">{pillar.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink/70">{pillar.body}</p>
              </div>
              <span className="mt-3 inline-block text-[10px] font-semibold uppercase tracking-[0.14em] text-burgundy group-hover:text-maroon">
                {pillar.linkLabel}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const TICKER_ITEMS = [
  { value: String(PROJECTS.length), label: "Projects & concepts documented" },
  { value: String(SERVICES.length), label: "Core disciplines" },
  { value: String(ZONES.length), label: "Published Kenya coverage zones" },
  { value: String(PROCESS_STEPS.length), label: "Stage delivery process" },
  { value: String(SERVICE_CATEGORIES.length), label: "Lifecycle categories" },
  { value: String(ARTICLES.length), label: "Planning guides & insights" },
];

/**
 * Full-bleed auto-flowing trust & platform-scope ticker in ATRO's maroon/gold palette.
 * Positioned mid-page so the hero transition stays uniquely architectural.
 */
export function TrustTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Platform scope and verifiable counts"
      className="relative border-y border-white/10 bg-maroon text-paper"
    >
      <div className="relative flex items-center">
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-12 bg-gradient-to-r from-maroon to-transparent sm:w-20" />
        <div className="pointer-events-none absolute bottom-0 right-14 top-0 z-10 w-12 bg-gradient-to-l from-maroon to-transparent sm:right-16 sm:w-20" />

        <Marquee speed={32} pauseOnHover paused={paused} className="flex-1 py-4 sm:py-5">
          <div className="flex items-center gap-10 px-5 sm:gap-14 sm:px-7">
            {TICKER_ITEMS.map((item) => (
              <div key={item.label} className="flex items-baseline gap-3 whitespace-nowrap">
                <span className="font-display text-2xl tabular-nums text-gold sm:text-3xl">
                  {item.value}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-paper/75 sm:text-[11px]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </Marquee>

        <div className="relative z-20 shrink-0 border-l border-white/10 bg-maroon px-3 py-3 sm:px-4">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? "Resume trust ticker" : "Pause trust ticker"}
            className="grid size-9 place-items-center rounded-full border border-white/20 text-paper/80 transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {paused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
          </button>
        </div>
      </div>
    </section>
  );
}

const STATS = [
  { value: PROJECTS.length, suffix: "", label: "Documented projects", description: "Active, in-design, completed and illustrative" },
  { value: SERVICES.length, suffix: "", label: "Core services", description: "Across 5 project lifecycle stages" },
  { value: ZONES.length, suffix: "", label: "Coverage zones", description: "Nairobi, Kiambu, Coast, Rift & Western" },
  { value: PROCESS_STEPS.length, suffix: "", label: "Process stages", description: "From initial brief to handover records" },
];

export function TrustStrip() {
  const { ref, revealed } = useRevealOnScroll();

  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-maroon" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-burgundy/50 via-maroon to-maroon" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-burgundy/30 rounded-full blur-[100px]" />
      </div>

      <div ref={ref} className={cn("relative mx-auto max-w-[1400px] px-6 sm:px-8 md:px-12 lg:px-16 py-16 md:py-20 reveal-on-scroll", revealed && "revealed")}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.1}
              className="text-center md:text-left p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <AnimatedCounter
                end={stat.value}
                suffix={stat.suffix}
                className="font-display text-4xl md:text-5xl text-gradient-gold"
              />
              <p className="mt-3 text-sm font-medium text-paper">{stat.label}</p>
              <p className="mt-1 text-xs text-paper/60">{stat.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
