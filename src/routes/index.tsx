import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { CtaBand } from "@/components/page-hero";
import { TestimonialMarquee } from "@/components/marquee";
import { PortalPreview } from "@/components/portal-preview";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { PracticeDossier, TrustTicker } from "@/components/trust-strip";
import { Button } from "@/components/ui/button";
import { useRevealOnScroll } from "@/hooks/use-reveal";
import { SplitText } from "@/components/scroll-effects";
import { COMPANY, featuredProjects, MYHARDWARE_URL, PROJECTS, SERVICES, SERVICE_CATEGORIES, ZONES } from "@/lib/site";
import { usePublishedCms } from "@/lib/use-published-cms";
import { useSiteStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      {
        title: "ATRO Design & Construction — Smart design and practical building",
      },
      {
        name: "description",
        content: COMPANY.lede,
      },
    ],
  }),
});

const HOME_FAQS = [
  {
    q: "Do I need drawings or a plot before contacting ATRO?",
    a: "No. You can start at the idea or feasibility stage, with an existing plot, or with completed drawings ready for cost planning and construction.",
  },
  {
    q: "How does ATRO price a project without guessing from square metres?",
    a: "We do not generate instant whole-build totals from floor area alone. Project pricing follows a defined brief, site assessment, measured quantities (BOQ), stated exclusions, and current supplier quotations.",
  },
  {
    q: "How do diaspora clients follow progress and approve payments?",
    a: "Diaspora clients use the same project record with timezone-aware scheduling, weekly written Friday updates with dated photographs, recorded portal approvals, and milestone-linked payments.",
  },
  {
    q: "Can I involve a local family member or adviser on my project?",
    a: "Yes. Through the portal's Project Circle, owners can invite a local representative to a single named project to read updates, request site visits, and submit recommendations while keeping final approvals and payments with the owner.",
  },
  {
    q: "How can I verify ATRO before committing?",
    a: "You can review our verification guide, check public Kenyan registers (NCA, BORAQS, EBK, BRS), visit our Nairobi office, or use our browser-only red-flag checker.",
  },
] as const;

function Home() {
  const diaspora = useSiteStore((s) => s.diasporaMode);
  const cms = usePublishedCms();
  const featured = featuredProjects();
  const cmsFeatured = cms.projects
    .filter((p) => p.featured)
    .map((p) => {
      const existing = PROJECTS.find((item) => item.slug === p.slug);
      return {
        ...p,
        featured: Boolean(p.featured),
        gallery: existing?.gallery ?? [{ src: p.image, alt: p.name }],
      };
    });
  const displayProjects = cmsFeatured.length > 0 ? cmsFeatured : featured;
  const copy = cms.homeCopy;

  const renderSection = (id: (typeof cms.homeSections)[number]["id"]) => {
    switch (id) {
      case "dossier":
        return (
          <PracticeDossier
            key={id}
            kicker={copy.dossierKicker}
            title={copy.dossierTitle}
            body={copy.dossierBody}
          />
        );
      case "work":
        return (
          <Proof
            key={id}
            projects={displayProjects}
            kicker={copy.workKicker}
            title={copy.workTitle}
            subtitle={copy.workSubtitle}
          />
        );
      case "liveProject":
        return (
          <HowWeWork
            key={id}
            kicker={copy.liveKicker}
            title={copy.liveTitle}
            subtitle={copy.liveSubtitle}
            projectSlug={copy.liveProjectSlug}
            moments={copy.liveMoments}
          />
        );
      case "services":
        return (
          <Services
            key={id}
            servicesOverride={cms.services}
            kicker={copy.servicesKicker}
            title={copy.servicesTitle}
          />
        );
      case "ticker":
        return <TrustTicker key={id} />;
      case "portal":
        return <PortalPreview key={id} experience="kenya" />;
      case "reviews":
        return <TestimonialMarquee key={id} reviews={cms.reviews} />;
      case "tools":
        return (
          <Tools
            key={id}
            kicker={copy.toolsKicker}
            title={copy.toolsTitle}
            subtitle={copy.toolsSubtitle}
          />
        );
      case "myhardware":
        return (
          <MyHardwareFeature
            key={id}
            kicker={copy.myhardwareKicker}
            title={copy.myhardwareTitle}
            body={copy.myhardwareBody}
          />
        );
      case "faq":
        return (
          <HomeFaq
            key={id}
            faqs={cms.faqs}
            kicker={copy.faqKicker}
            title={copy.faqTitle}
            subtitle={copy.faqSubtitle}
          />
        );
      case "cta":
        return (
          <CtaBand
            key={id}
            title={copy.ctaTitle}
            body={copy.ctaBody}
            ctaLabel={copy.ctaLabel}
          />
        );
    }
  };

  return (
    <>
      <Hero hero={cms.hero} />
      {diaspora ? <DiasporaBanner /> : null}
      {cms.homeSections.filter((s) => s.enabled).map((s) => renderSection(s.id))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "GeneralContractor",
            name: COMPANY.name,
            url: "https://atroconstruction.co.ke",
            email: COMPANY.email,
            telephone: COMPANY.phoneTel,
            openingHours: "Mo-Sa 08:30-17:30",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Nairobi",
              addressCountry: "KE",
            },
            areaServed: ZONES.map((z) => z.name),
            description: COMPANY.lede,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: cms.faqs.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          }),
        }}
      />
    </>
  );
}

/* ─── Hero ─── */
function Hero({ hero }: { hero: ReturnType<typeof usePublishedCms>["hero"] }) {
  const eyebrowParts = hero.eyebrow.split("/");
  return (
    <section className="relative flex min-h-[70svh] items-center overflow-hidden bg-maroon md:min-h-[76svh]">
      <img
        src={hero.image || "/catalog/images/hero.webp"}
        alt=""
        className="absolute inset-0 size-full object-cover object-[62%_center]"
        fetchPriority="high"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,7,10,0.92)_0%,rgba(34,6,11,0.86)_34%,rgba(34,6,11,0.65)_58%,rgba(34,6,11,0.4)_100%)]"
        aria-hidden
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(145,111,63,0.14),transparent_32%)]" aria-hidden />

      <div className="relative mx-auto w-full max-w-[1400px] px-6 pt-28 pb-16 sm:py-16 sm:px-8 md:px-12 lg:px-16">
        <div className="grid items-end gap-8 lg:grid-cols-1 lg:gap-12">
          <div className="max-w-[760px]">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper drop-shadow-[0_1px_5px_rgba(0,0,0,0.95)] sm:text-xs">
              {eyebrowParts.length > 1 ? (
                <>
                  {eyebrowParts[0].trim()}{" "}
                  <span className="mx-2 text-paper/75">/</span>{" "}
                  {eyebrowParts.slice(1).join("/").trim()}
                </>
              ) : (
                hero.eyebrow
              )}
            </p>

            <h1 className="max-w-[660px] font-display text-[2.2rem] leading-[0.94] tracking-[-0.045em] text-white sm:text-[2.7rem] md:text-[3.2rem] lg:text-[3.7rem]">
              {hero.title}
            </h1>

            <p className="mt-5 max-w-[580px] text-base leading-relaxed text-white/80 sm:text-lg">
              {hero.lede}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/start"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-maroon transition-all duration-300 hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {hero.primaryCtaLabel}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                to="/projects"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 bg-white/5 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-all duration-300 hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {hero.secondaryCtaLabel}
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

function HowWeWork({
  kicker,
  title,
  subtitle,
  projectSlug,
  moments: cmsMoments,
}: {
  kicker: string;
  title: string;
  subtitle: string;
  projectSlug: string;
  moments: ReturnType<typeof usePublishedCms>["homeCopy"]["liveMoments"];
}) {
  const project =
    PROJECTS.find((item) => item.slug === projectSlug) ??
    PROJECTS.find((item) => item.slug === "pcea-baraka-church");
  const moments =
    cmsMoments.length > 0
      ? cmsMoments.map((m) => ({ ...m, alt: `${m.title} (${m.date})` }))
      : [
          ...(project
            ? [
                {
                  date: "Design intent",
                  title: project.name,
                  caption: project.excerpt,
                  image: project.image,
                  alt: `Design view of ${project.name}`,
                },
              ]
            : []),
          ...(project?.timeline?.map((moment) => ({
            ...moment,
            alt: `${project.name}: ${moment.title}, ${moment.date}`,
          })) ?? []),
        ];
  const [activeMoment, setActiveMoment] = useState(0);
  const safeIndex = Math.min(activeMoment, Math.max(0, moments.length - 1));
  const selectedMoment = moments[safeIndex];

  function moveMoment(direction: -1 | 1) {
    setActiveMoment((current) => (current + direction + moments.length) % moments.length);
  }

  function handleMomentKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = (index + 1) % moments.length;
      setActiveMoment(next);
      document.getElementById(`kenya-project-tab-${next}`)?.focus();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const previous = (index - 1 + moments.length) % moments.length;
      setActiveMoment(previous);
      document.getElementById(`kenya-project-tab-${previous}`)?.focus();
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const target = event.key === "Home" ? 0 : moments.length - 1;
      setActiveMoment(target);
      document.getElementById(`kenya-project-tab-${target}`)?.focus();
    }
  }

  if (!project || !selectedMoment) return null;

  return (
    <section className="bg-[#f5efe7] py-10 sm:py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="mb-6 max-w-3xl sm:mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy">
            {kicker}
          </p>
          <h2 className="mt-3 font-display text-[1.8rem] text-maroon sm:text-[2.2rem] md:text-[2.9rem]">
            {title}
          </h2>
          <p className="mt-3 text-sm text-ink/65 sm:text-base">{subtitle}</p>
        </div>

        <div className="overflow-hidden rounded-[1.5rem] border border-[#d7cab7] bg-white shadow-[0_20px_55px_-35px_rgba(60,5,8,0.4)]">
          <div
            role="tablist"
            aria-label={`${project.name} project stages`}
            className="grid grid-cols-2 gap-1 border-b border-ink/10 p-2 sm:grid-cols-3 lg:grid-cols-5"
          >
            {moments.map((moment, index) => (
              <button
                key={`${moment.date}-${moment.title}`}
                id={`kenya-project-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={activeMoment === index}
                aria-controls="kenya-project-panel"
                tabIndex={activeMoment === index ? 0 : -1}
                onClick={() => setActiveMoment(index)}
                onKeyDown={(event) => handleMomentKeyDown(event, index)}
                className={`min-h-11 rounded-lg px-3 py-2 text-left text-xs transition-colors sm:text-sm ${
                  activeMoment === index
                    ? "bg-maroon text-paper"
                    : "text-ink/65 hover:bg-[#f5efe7] hover:text-maroon"
                }`}
              >
                <span className="block font-medium">{moment.title}</span>
                <span className={`mt-0.5 block text-[10px] ${activeMoment === index ? "text-paper/65" : "text-ink/45"}`}>
                  {moment.date}
                </span>
              </button>
            ))}
          </div>

          <div
            id="kenya-project-panel"
            role="tabpanel"
            aria-labelledby={`kenya-project-tab-${activeMoment}`}
            tabIndex={0}
            className="grid lg:grid-cols-[1.15fr_0.85fr]"
          >
            <img
              key={selectedMoment.image}
              src={selectedMoment.image}
              alt={selectedMoment.alt}
              className="aspect-[16/10] w-full bg-stone object-cover lg:aspect-[4/3]"
              loading="lazy"
            />
            <div className="flex flex-col justify-between p-5 sm:p-7 lg:p-9">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-burgundy">
                  {selectedMoment.date}
                </p>
                <h3 className="mt-3 font-display text-2xl text-maroon sm:text-3xl">
                  {selectedMoment.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65 sm:text-base">
                  {selectedMoment.caption}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
                <Link
                  to="/projects/$slug"
                  params={{ slug: project.slug }}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-burgundy hover:text-maroon"
                >
                  Full project story <ArrowRight className="size-4" aria-hidden />
                </Link>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => moveMoment(-1)}
                    aria-label="Previous project stage"
                    className="grid size-9 place-items-center rounded-full border border-ink/15 text-maroon hover:bg-[#f5efe7]"
                  >
                    <ChevronLeft className="size-4" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveMoment(1)}
                    aria-label="Next project stage"
                    className="grid size-9 place-items-center rounded-full border border-ink/15 text-maroon hover:bg-[#f5efe7]"
                  >
                    <ChevronRight className="size-4" aria-hidden />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Proof ─── */
function Proof({
  projects,
  kicker,
  title,
  subtitle,
}: {
  projects: ReturnType<typeof featuredProjects>;
  kicker: string;
  title: string;
  subtitle: string;
}) {
  const { ref, revealed } = useRevealOnScroll();

  return (
    <section className="bg-[#f5efe7] py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 md:px-12 lg:px-16">
        <div ref={ref} className={cn("reveal-on-scroll mb-12 flex items-end justify-between gap-6", revealed && "revealed")}>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy">
              {kicker}
            </p>
            <SplitText
              text={title}
              tag="h2"
              className="mt-3 font-display text-[2.2rem] text-maroon md:text-[2.9rem]"
              delay={100}
            />
            <p className="mt-2 max-w-2xl text-sm text-ink/65">{subtitle}</p>
          </div>
          <Link
            to="/projects"
            className="hidden items-center gap-1 text-[12px] uppercase tracking-[0.16em] text-burgundy hover:text-maroon sm:inline-flex"
          >
            All projects <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 stagger">
          {projects.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center sm:text-left">
          <Button asChild variant="outline" className="rounded-full border-maroon/30 bg-transparent text-maroon hover:bg-maroon hover:text-paper">
            <Link to="/projects">
              View all projects
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ─── Services ─── */
function Services({
  servicesOverride,
  kicker,
  title,
}: {
  servicesOverride?: ReturnType<typeof usePublishedCms>["services"];
  kicker: string;
  title: string;
}) {
  const { ref, revealed } = useRevealOnScroll();

  const featuredServices = SERVICE_CATEGORIES.flatMap((category) => {
    const base = SERVICES.find((item) => item.category === category.id);
    if (!base) return [];
    const override = servicesOverride?.find((s) => s.slug === base.slug);
    const service = override ? { ...base, title: override.title, lede: override.lede } : base;
    return [{ category, service }];
  });

  return (
    <section className="bg-[#0f0d0e] py-16 text-paper md:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 md:px-12 lg:px-16">
        <div
          ref={ref}
          className={cn(
            "reveal-on-scroll mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end",
            revealed && "revealed",
          )}
        >
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">{kicker}</p>
            <SplitText
              text={title}
              tag="h2"
              className="mt-3 font-display text-[2.2rem] text-white md:text-[2.9rem]"
              delay={100}
            />
          </div>
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-1 text-[12px] uppercase tracking-[0.16em] text-gold hover:text-gold-light"
          >
            Explore all services <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 stagger">
          {featuredServices.map(({ category, service }, i) => (
            <Reveal key={category.id} delay={i * 0.08}>
              <Link
                to="/services"
                search={{ service: service.slug }}
                className="group card-lift block h-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/3 transition-all duration-300 hover:border-gold/35 hover:shadow-[0_30px_70px_rgba(0,0,0,0.2)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-stone">
                  <img
                    src={service.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120d0e]/90 via-[#120d0e]/10 to-transparent" />
                  <span className="absolute bottom-4 left-5 text-[11px] uppercase tracking-[0.16em] text-white/90">
                    {category.title}
                  </span>
                  <span className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white/90 text-maroon transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <div className="p-3 sm:p-6">
                  <h3 className="font-display text-sm leading-tight text-white transition-colors duration-300 group-hover:text-gold sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[10px] leading-snug text-white/70 sm:text-sm sm:leading-relaxed">{service.lede}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[8px] uppercase tracking-[0.08em] text-gold group-hover:text-gold-light sm:mt-5 sm:text-[11px] sm:tracking-[0.14em]">
                    Explore this service
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── MyHardware ─── */
function MyHardwareFeature({
  kicker,
  title,
  body,
}: {
  kicker: string;
  title: string;
  body: string;
}) {
  return (
    <section className="border-y border-line/50 bg-[#f3ede5] py-8 md:py-10">
      <div className="container-wide">
        <div className="flex flex-col gap-4 rounded-2xl border border-[#d9cab4] bg-[#f9f5ee] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="max-w-3xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-burgundy">
              {kicker}
            </p>
            <h2 className="mt-2 font-display text-2xl text-maroon md:text-3xl">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70 md:text-base">{body}</p>
          </div>
          <a
            href={MYHARDWARE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-maroon/25 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-maroon transition-colors hover:border-maroon hover:bg-white/60 sm:self-auto"
          >
            Explore MyHardware by ATRO
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── Tools ─── */
function Tools({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle: string;
}) {
  const { ref, revealed } = useRevealOnScroll();

  const tools = [
    {
      title: "Material Price Reference",
      desc: "Compare dated PPRA unit prices for selected construction materials across five surveyed towns.",
      link: "/tools/material-prices",
      icon: "📊",
    },
    {
      title: "Zone Map",
      desc: "Check delivery coverage and service viability by county before you invest in the idea.",
      link: "/tools/zone-map",
      icon: "📍",
    },
    {
      title: "BOQ Generator",
      desc: "Frame measured quantities and enter current supplier or contractor rates; templates do not include prices or quantities.",
      link: "/tools/boq-generator",
      icon: "🧾",
    },
  ];

  return (
    <section className="bg-[#f5efe7] py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 md:px-12 lg:px-16">
        <div ref={ref} className={cn("reveal-on-scroll mx-auto mb-12 max-w-3xl text-center", revealed && "revealed")}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy">
            {kicker}
          </p>
          <h2 className="mt-3 font-display text-[2.2rem] text-maroon md:text-[2.9rem]">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/70">{subtitle}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-3 stagger">
          {tools.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.1}>
              <Link
                to={t.link}
                className="group card-lift block h-full rounded-xl border border-maroon/15 bg-[#1b1516] p-3 text-left text-paper transition-all duration-300 hover:border-gold/35 hover:bg-[#241a1b] hover:shadow-[0_25px_55px_rgba(60,5,8,0.18)] sm:rounded-[1.5rem] sm:p-5 lg:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex size-8 items-center justify-center rounded-xl bg-white/8 text-lg sm:size-12 sm:rounded-2xl sm:text-2xl">{t.icon}</span>
                  <span className="inline-flex items-center gap-1 text-[8px] uppercase tracking-[0.08em] text-gold group-hover:text-gold-light sm:text-[11px] sm:tracking-[0.14em]">
                    Open <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
                <h3 className="mt-3 font-display text-sm leading-tight text-paper transition-colors duration-300 group-hover:text-gold sm:mt-5 sm:text-2xl">
                  {t.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-[10px] leading-snug text-paper/70 sm:text-sm sm:leading-relaxed">{t.desc}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Home FAQ ─── */
function HomeFaq({
  faqs,
  kicker,
  title,
  subtitle,
}: {
  faqs: ReturnType<typeof usePublishedCms>["faqs"];
  kicker: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section id="faq" aria-labelledby="home-faq-heading" className="scroll-mt-24 bg-paper py-14 md:py-16">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:gap-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy">
              {kicker}
            </p>
            <h2 id="home-faq-heading" className="mt-2 font-display text-[2rem] leading-tight text-maroon md:text-[2.5rem]">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">{subtitle}</p>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link
                to="/verify"
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-burgundy hover:text-maroon"
              >
                Verification guide <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
              <Link
                to="/fees"
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-burgundy hover:text-maroon"
              >
                Fees &amp; payment terms <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            </div>
          </div>

          <div className="divide-y divide-line/70 rounded-2xl border border-line/70 bg-cream px-5 sm:px-7">
            {faqs.map((item) => (
              <details key={item.q} className="group py-4 sm:py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-maroon marker:hidden">
                  <span className="text-sm sm:text-base">{item.q}</span>
                  <span
                    className="shrink-0 text-lg text-gold transition-transform group-open:rotate-45"
                    aria-hidden
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2.5 pr-6 text-xs leading-relaxed text-ink/75 sm:text-sm">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Diaspora Banner ─── */
function DiasporaBanner() {
  return (
    <div className="bg-gradient-to-r from-gold to-gold-light text-maroon">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 md:px-12 lg:px-16 py-3 text-sm flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
        <p>
          Diaspora mode is on. Contact, timelines and proof of progress are set up for clients who are not on the site.
        </p>
        <Link to="/contact" className="uppercase tracking-[0.14em] text-[11px] font-medium underline-animate">
          How we run remote projects →
        </Link>
      </div>
    </div>
  );
}
