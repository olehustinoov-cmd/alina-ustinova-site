import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Achievements & Awards — Alina Ustinova" };

type Group = { title: string; items: string[] };

const groups: Group[] = [
  {
    title: "Championship Titles",
    items: [
      "OMC Asia 2026 — 1st Place, Fantasy Lashes & Makeup · Team USA",
      "OMC Asia 2026 — 3rd Place, Nail Aesthetics · Team USA",
      "Multiple-time winner and medalist at international beauty championships",
    ],
  },
  {
    title: "Methodology & Authorship",
    items: [
      "Author of the “Adaptive Line Balance Method” — a proprietary, competition-level technique for makeup and brow architecture, built around facial-asymmetry correction, individualized adaptation, and precise line work (eyeliner, contour, brow shape)",
      "Fantasy makeup specialist",
      "International brow, nail, and makeup artist",
    ],
  },
  {
    title: "Teaching & Coaching",
    items: [
      "Educator across brow, nail, makeup, and fantasy disciplines",
      "Trains masters in brow architecture, nail aesthetics, makeup, and fantasy lashes",
      "Coaches competitors preparing for international beauty championships",
      "Conducts professional masterclasses and live demonstrations",
    ],
  },
  {
    title: "Speaking & Industry Presence",
    items: [
      "Speaker at professional beauty events",
      "Beauty speaker at professional industry level",
      "Judge and participant at international beauty competitions",
      "High-level competitive and creative beauty work",
    ],
  },
  {
    title: "Publications & Collaborations",
    items: [
      "Expert features and professional commentary in international beauty publications",
      "Author works and competition pieces published in international beauty magazines and collection projects",
      "Participant in international beauty projects and creative collaborations",
    ],
  },
];

export default function AchievementsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Achievements & Awards"
        title="A record of recognition."
        intro="Championship titles, original methodologies, and selected contributions to the international beauty industry."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-6 lg:px-10 space-y-20">
          {groups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 60} as="div">
              <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-line">
                <h2 className="font-serif text-3xl lg:text-4xl font-light">
                  {g.title}
                </h2>
                <p className="text-xs tracking-luxe uppercase text-muted">
                  {String(g.items.length).padStart(2, "0")}
                </p>
              </div>

              <ul className="space-y-5">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="grid grid-cols-[auto_1fr] gap-6 items-start group"
                  >
                    <span className="text-accent text-xl leading-none mt-1 group-hover:scale-125 transition-transform">
                      ◆
                    </span>
                    <span className="text-[17px] leading-relaxed text-foreground/90">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
