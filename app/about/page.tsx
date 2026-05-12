import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata = { title: "About — Alina Ustinova" };

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A career built on precision and patience."
        intro={`Working from Miami since 2019, Alina Ustinova has spent ${site.yearsExperience}+ years refining a single discipline: the architecture of natural beauty.`}
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-16">
          <Reveal as="div" className="lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden border border-line">
              <Image
                src="/images/alina-hero.jpg"
                alt="Portrait of Alina Ustinova"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-[1500ms] hover:scale-105"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7 space-y-6 text-[17px] lg:text-[18px] leading-relaxed text-foreground/90">
            <Reveal as="p" delay={80}>
              Based in Miami, Alina is a beauty artist and educator working
              across three disciplines: makeup, brow shaping, and Russian
              manicure. Her practice is private, by appointment, and built
              around long-term work with each client.
            </Reveal>
            <Reveal as="p" delay={140}>
              Her approach is grounded in the conviction that lasting beauty
              comes from study, not embellishment. Every appointment begins
              with the face: its proportions, its light, its history. Only
              then does the brush, the tweezer, or the file begin its work.
            </Reveal>
            <Reveal as="p" delay={200}>
              In addition to private clients, Alina coaches emerging
              professionals through Ustinova Academy, including dedicated
              preparation for international beauty championships — most
              recently as a 1st-place winner with Team USA in Fantasy Lashes &
              Makeup, and 3rd-place medalist in Nail Aesthetics, at OMC Asia
              2026.
            </Reveal>
            <Reveal as="p" delay={260}>
              Her practice extends beyond the chair. Alina is the author of the{" "}
              <em>Adaptive Line Balance Method</em> — a competition-level
              technique applied across her makeup and brow work, built on
              facial-asymmetry correction, individualized adaptation, and
              disciplined line work. She is a regular speaker, judge, and
              contributor to international beauty publications.
            </Reveal>
            <Reveal as="p" delay={320}>
              She speaks with clients in {site.languages.join(", ")}.
            </Reveal>

            <Reveal as="div" delay={380}>
              <dl className="grid grid-cols-2 gap-8 pt-10 border-t border-line">
                <div>
                  <dt className="text-xs tracking-luxe uppercase text-muted mb-2">
                    Based In
                  </dt>
                  <dd className="font-serif text-2xl">Miami, FL</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-luxe uppercase text-muted mb-2">
                    Practicing Since
                  </dt>
                  <dd className="font-serif text-2xl">2019</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-luxe uppercase text-muted mb-2">
                    Disciplines
                  </dt>
                  <dd className="font-serif text-2xl">Makeup · Brows · Nails</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-luxe uppercase text-muted mb-2">
                    Languages
                  </dt>
                  <dd className="font-serif text-2xl">
                    {site.languages.join(" · ")}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
