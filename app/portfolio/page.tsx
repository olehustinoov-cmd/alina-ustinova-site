import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Portfolio — Alina Ustinova" };

const categories = [
  { name: "Bridal", count: 12 },
  { name: "Editorial", count: 8 },
  { name: "Brows", count: 10 },
  { name: "Nails", count: 14 },
];

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Selected work."
        intro="A curated record of recent client sessions — bridal, editorial, brow design, and nail art."
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="flex flex-wrap gap-3 mb-12">
            {categories.map((c) => (
              <span
                key={c.name}
                className="text-xs tracking-luxe uppercase border border-line px-4 py-2 text-muted hover:border-accent hover:text-accent transition-colors cursor-default"
              >
                {c.name} · {c.count}
              </span>
            ))}
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="aspect-[3/4] bg-accent-soft/40 border border-line flex items-center justify-center text-xs tracking-luxe uppercase text-muted/60 hover:bg-accent-soft/70 transition-colors cursor-pointer">
                  Photo {i + 1}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-12 text-center text-xs tracking-luxe uppercase text-muted">
              Photos to be added — gallery placeholder
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
