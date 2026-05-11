import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Student Work — Alina Ustinova" };

export default function StudentWorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Student Work"
        title="Where teaching becomes proof."
        intro="A selection of work produced by Ustinova Academy graduates — evidence that craft can be transferred."
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <Reveal key={i} delay={i * 70}>
                <figure className="space-y-3">
                  <div className="aspect-square bg-accent-soft/40 border border-line flex items-center justify-center text-xs tracking-luxe uppercase text-muted/60 hover:bg-accent-soft/70 transition-colors cursor-pointer">
                    Student work {i + 1}
                  </div>
                  <figcaption className="text-xs tracking-luxe uppercase text-muted">
                    Student name · Course
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-12 text-center text-xs tracking-luxe uppercase text-muted">
              Student photos to be added
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
