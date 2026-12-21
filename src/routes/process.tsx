import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBand, PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { PROCESS_STEPS } from "@/lib/site";

export const Route = createFileRoute("/process")({
  component: ProcessPage,
  head: () => ({
    meta: [
      { title: "Our process — ATRO Design & Construction" },
      {
        name: "description",
        content:
          "Eight steps from consultation to handover: assessment, design, cost planning, approvals, construction and communication.",
      },
    ],
  }),
});

function ProcessPage() {
  return (
    <>
      <PageHero
        kicker="Process"
        title="A clear path from first brief to handover."
        lede="Follow the project through assessment, design, cost planning, approvals, construction and handover—with the next step made clear."
        image="/catalog/images/site.webp"
      />
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 md:py-16">
        <div className="mb-10 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy">
            Eight-stage delivery sequence
          </p>
          <h2 className="mt-2 font-display text-3xl text-maroon sm:text-4xl">
            Every stage has an owner, an output and an approval gate.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
            Local and diaspora clients follow the same structured sequence in the ATRO project
            portal—so scope, cost assumptions, inspections and handover obligations stay recorded in
            one place.
          </p>
        </div>

        <ol className="relative ml-3 space-y-8 border-l border-gold/50">
          {PROCESS_STEPS.map((s) => (
            <li key={s.n} className="relative pl-8 sm:pl-10">
              <span className="absolute -left-3.5 top-5 inline-flex size-7 items-center justify-center rounded-xs bg-burgundy text-[11px] font-semibold text-paper">
                {s.n}
              </span>
              <article className="rounded-2xl border border-line/70 bg-paper p-5 shadow-soft sm:p-6">
                <h3 className="font-display text-2xl text-maroon sm:text-3xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75 sm:text-base">{s.body}</p>
                <dl className="mt-5 grid gap-3 border-t border-line/60 pt-4 sm:grid-cols-3">
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-burgundy">
                      Evidence &amp; output
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-ink/70">{s.output}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-burgundy">
                      Responsibility
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-ink/70">
                      {s.responsibility}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-burgundy">
                      Approval gate
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-ink/70">{s.gate}</dd>
                  </div>
                </dl>
              </article>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/start">Start at step one</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/services">Explore services by stage</Link>
          </Button>
        </div>
      </section>
      <CtaBand title="Start your project" />
    </>
  );
}
