import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Academy & Courses — Alina Ustinova" };

const courses = [
  {
    code: "01",
    name: "Makeup Mastery",
    duration: "5 days · 20 hours",
    level: "Foundation → Advanced",
    summary:
      "From skin preparation and color theory to bridal and editorial finish. Mixed theory, demonstration, and supervised hands-on practice on live models.",
    modules: [
      "Skin science & preparation",
      "Color theory and palette building",
      "Bridal and special-event looks",
      "Editorial / photoshoot direction",
      "Client consultation & business",
    ],
    investment: "$1,800",
  },
  {
    code: "02",
    name: "Brow Architecture",
    duration: "4 days · 15 hours",
    level: "Shaping · Lamination · Henna",
    summary:
      "The full vocabulary of modern brow work: facial mapping, shaping, tinting, henna, and lamination protocols.",
    modules: [
      "Facial mapping & symmetry",
      "Shaping techniques (wax, thread, tweeze)",
      "Tinting & henna chemistry",
      "Lamination protocol",
      "Aftercare & client retention",
    ],
    investment: "$1,500",
  },
  {
    code: "03",
    name: "Championship Preparation",
    duration: "Customized · 1-on-1",
    level: "Competition coaching",
    summary:
      "Private preparation for national and international beauty championships. Built around the candidate's discipline, target competition, and submission category.",
    modules: [
      "Category strategy & rule analysis",
      "Composition and signature look",
      "Speed and reproducibility under judging conditions",
      "Mock judging & feedback rounds",
      "Presentation, photography, portfolio submission",
    ],
    investment: "On request",
  },
];

export default function AcademyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Ustinova Academy"
        title="Three programs. One standard."
        intro="Small-cohort, hands-on training for beauty professionals serious about long-term work — and for competitors preparing for the international stage."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-6 lg:px-10 space-y-20">
          {courses.map((c, i) => (
            <Reveal
              key={c.code}
              delay={i * 80}
              as="article"
              className="grid lg:grid-cols-12 gap-10 pb-16 border-b border-line last:border-0"
            >
              <div className="lg:col-span-4">
                <p className="text-xs tracking-luxe uppercase text-accent mb-3">
                  Course {c.code}
                </p>
                <h2 className="font-serif text-4xl font-light">{c.name}</h2>
                <p className="text-xs tracking-luxe uppercase text-muted mt-4">
                  {c.duration}
                </p>
                <p className="text-xs tracking-luxe uppercase text-muted mt-1">
                  {c.level}
                </p>
                <p className="font-serif text-2xl text-accent mt-6">
                  {c.investment}
                </p>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <p className="text-[17px] leading-relaxed text-foreground/90">
                  {c.summary}
                </p>
                <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-[15px] text-foreground/80">
                  {c.modules.map((m) => (
                    <li key={m} className="pl-4 relative">
                      <span className="absolute left-0 top-3 w-2 h-px bg-accent" />
                      {m}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="inline-block text-[13px] tracking-luxe uppercase border border-foreground px-6 py-3 hover:bg-foreground hover:text-background"
                >
                  Apply / Inquire
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
