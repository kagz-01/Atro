import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { MaterialPrices } from "@/components/material-prices";
import { Badge } from "@/components/ui/badge";
import { COMPANY } from "@/lib/site";

export const Route = createFileRoute("/tools/material-prices")({
  component: MaterialPricesPage,
  head: () => ({
    meta: [
      { title: `Material Prices | ${COMPANY.name}` },
      {
        name: "description",
        content:
          "Browse dated, indicative construction material-price references for Kenya. Verify current supplier prices before budgeting or ordering.",
      },
    ],
  }),
});

function MaterialPricesPage() {
  return (
    <main className="pt-24 pb-24 sm:pt-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 md:px-12 lg:px-16">
        {/* Breadcrumb */}
        <Link
          to="/tools"
          className="mb-8 inline-flex min-h-12 items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-burgundy hover:text-maroon"
        >
          <ArrowLeft className="size-3.5" />
          All tools
        </Link>

        <div className="max-w-2xl mb-12">
          <Badge tone="maroon" className="mb-4">
            Material Prices
          </Badge>
          <h1 className="font-display text-4xl md:text-5xl text-maroon">
            Material price references
          </h1>
          <p className="mt-5 text-ink/70 text-lg">
            These are dated planning references, not live supplier prices. Figures exclude
            transport, delivery, taxes, wastage, brand or grade differences and site availability—verify
            current quotations with suppliers before budgeting or ordering.
          </p>
        </div>

        <MaterialPrices />

        {/* CTA */}
        <div className="mt-16 p-8 md:p-12 bg-maroon text-paper rounded-sm">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl text-paper">Need a project-specific cost plan?</h2>
            <p className="mt-3 text-paper/70">
              A measured BOQ records the project quantities and priced assumptions. Confirm current
              supplier quotations, delivery, tax and contract terms before ordering or committing.
            </p>
            <Link
              to="/start"
              className="mt-6 inline-flex h-12 px-6 items-center bg-gold text-maroon text-[12px] uppercase tracking-[0.16em] font-medium rounded-xs hover:bg-gold-light"
            >
              Request a call
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
