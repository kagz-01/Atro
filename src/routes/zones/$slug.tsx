import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BackLink } from "@/components/back-link";
import { CtaBand } from "@/components/page-hero";
import { ProjectCard } from "@/components/project-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projectsInZone, zoneBySlug } from "@/lib/site";
import { zoneFunnel } from "@/lib/zones";
import { useSiteStore } from "@/lib/store";
import { useEffect } from "react";

export const Route = createFileRoute("/zones/$slug")({
  component: ZoneDetail,
  loader: ({ params }) => {
    const zone = zoneBySlug(params.slug);
    if (!zone) throw notFound();
    return { zone, projects: projectsInZone(zone.slug) };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.zone.seoTitle ?? "Zone — ATRO" },
      { name: "description", content: loaderData?.zone.seoDescription ?? "" },
    ],
  }),
});

function ZoneDetail() {
  const { zone, projects } = Route.useLoaderData();
  const funnel = zoneFunnel(zone.slug);
  const setZone = useSiteStore((s) => s.setSelectedZone);
  useEffect(() => {
    setZone(zone.slug);
  }, [zone.slug, setZone]);

  return (
    <>
      <section className="pt-28 md:pt-36 pb-12 bg-maroon text-paper">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 md:px-12 lg:px-16">
          <BackLink to="/zones" tone="light">All zones</BackLink>
          <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gold">
            {zone.region}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge tone="gold">{zone.coverage}</Badge>
            {funnel ? <Badge tone="paper">{funnel.availability.label}</Badge> : null}
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-[2.3rem] leading-[0.96] text-paper sm:text-5xl md:text-6xl lg:text-7xl">
            {zone.name}
          </h1>
          <p className="mt-6 max-w-2xl text-base text-paper/75 sm:text-lg">{zone.summary}</p>
          {funnel ? (
            <p className="mt-6 max-w-2xl rounded-2xl border border-paper/15 bg-paper/5 p-5 text-[14px] leading-relaxed text-paper/75">
              {funnel.availability.promise}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="gold">
              <Link to="/start" search={{ zone: zone.slug }}>
                {funnel?.availability.cta ?? `Start a project in ${zone.name}`}
              </Link>
            </Button>
            <Button asChild variant="line">
              <Link to="/projects">Work in this zone</Link>
            </Button>
            {zone.status !== "diaspora" ? (
              <Button asChild variant="line">
                <Link to="/login" search={{ returnTo: undefined }}>
                  Open a client account
                </Link>
              </Button>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 sm:px-8 md:px-12 lg:px-16 py-16 grid md:grid-cols-3 gap-8">
        <Fact label="Coverage" value={zone.coverage} />
        <Fact label="Typical work" value={zone.typical} />
        <Fact label="Logistics" value={zone.logistics} />
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://atroconstruction.co.ke" },
              { "@type": "ListItem", position: 2, name: "Zones", item: "https://atroconstruction.co.ke/zones" },
              {
                "@type": "ListItem",
                position: 3,
                name: zone.name,
                item: `https://atroconstruction.co.ke/zones/${zone.slug}`,
              },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Design & Construction in ${zone.name}`,
            description: zone.seoDescription,
            provider: { "@type": "Organization", name: "ATRO Design & Construction" },
            areaServed: { "@type": "Place", name: `${zone.name}, ${zone.region}, Kenya` },
          }),
        }}
      />
      {zone.faqs.length ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: zone.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a },
              })),
            }),
          }}
        />
      ) : null}

      {funnel ? (
        <section className="mx-auto max-w-[1400px] px-6 sm:px-8 md:px-12 lg:px-16 pb-12">
          <h2 className="font-display text-[1.7rem] text-maroon sm:text-3xl">What building here involves</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink/65 sm:text-[15px]">
            {funnel.localNote}
          </p>
        </section>
      ) : null}

      {projects.length ? (
        <section className="mx-auto max-w-[1400px] px-6 sm:px-8 md:px-12 lg:px-16 pb-12">
          <h2 className="mb-8 font-display text-[1.7rem] text-maroon sm:text-3xl">Work in {zone.name}</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      ) : (
        <p className="mx-auto max-w-[1400px] px-6 sm:px-8 md:px-12 lg:px-16 pb-12 text-ink/70">
          No published projects in this zone yet. The enquiry form still works — we will tell you if the site is outside current coverage.
        </p>
      )}

      <section className="mx-auto max-w-[1400px] px-6 sm:px-8 md:px-12 lg:px-16 pb-20">
        <h2 className="mb-6 font-display text-[1.7rem] text-maroon sm:text-3xl">Questions we hear here</h2>
        <div className="space-y-3">
          {zone.faqs.map((f) => (
            <details key={f.q} className="border border-line bg-cream p-5 rounded-sm">
              <summary className="cursor-pointer font-display text-xl text-maroon">{f.q}</summary>
              <p className="mt-3 text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-line p-6 bg-cream rounded-sm">
      <p className="text-[11px] uppercase tracking-[0.16em] text-gold">{label}</p>
      <p className="mt-2 text-ink/80">{value}</p>
    </div>
  );
}
