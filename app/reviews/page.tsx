import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Reviews — Alina Ustinova" };

const reviews = [
  {
    quote:
      "Quietly the best bridal experience I've had. Calm hands, sharp eye, the makeup lasted from morning ceremony into the after-party.",
    name: "M. R.",
    role: "Bride · Miami",
  },
  {
    quote:
      "I came for brow lamination and left understanding the shape of my face for the first time. Truly a different level.",
    name: "K. S.",
    role: "Client",
  },
  {
    quote:
      "Took the Championship Preparation course before nationals. Placed top three. Worth every minute.",
    name: "A. V.",
    role: "Academy graduate",
  },
  {
    quote:
      "Russian manicure done so cleanly that my next salon refused to redo it — they just maintained it. Says everything.",
    name: "E. P.",
    role: "Client",
  },
];

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reviews"
        title="In their own words."
        intro="A small selection of recent client and student feedback."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-6 lg:px-10 grid md:grid-cols-2 gap-6 lg:gap-8">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 80}>
              <figure className="bg-card border border-line p-10 flex flex-col justify-between min-h-[280px] h-full hover:border-accent transition-colors">
                <blockquote className="font-serif text-xl lg:text-2xl font-light leading-snug">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 text-xs tracking-luxe uppercase text-muted">
                  {r.name} · {r.role}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
