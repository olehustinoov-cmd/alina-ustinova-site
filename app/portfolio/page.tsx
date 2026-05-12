import PageHeader from "@/components/PageHeader";
import PortfolioGallery from "@/components/PortfolioGallery";

export const metadata = { title: "Portfolio — Alina Ustinova" };

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Selected work."
        intro="A curated record of recent client and competition work — across makeup, brow shaping, and Russian manicure."
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <PortfolioGallery />
        </div>
      </section>
    </>
  );
}
