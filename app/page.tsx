import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* HERO — dark split */}
      <section className="relative min-h-[640px] lg:h-[680px] grid lg:grid-cols-2 overflow-hidden">
        {/* LEFT — dark */}
        <div className="relative bg-foreground text-background flex items-center order-2 lg:order-1">
          <div className="px-8 lg:px-16 py-24 lg:py-0 max-w-2xl">
            <p
              className="text-[11px] tracking-luxe uppercase text-accent mb-8 anim-fade-in"
              style={{ animationDelay: "100ms" }}
            >
              {site.location} · By Appointment
            </p>
            <h1
              className="font-serif text-5xl sm:text-6xl lg:text-[5.5rem] leading-[0.95] font-light anim-fade-up"
              style={{ animationDelay: "200ms" }}
            >
              The art of <span className="italic">quiet</span> beauty.
            </h1>
            <p
              className="mt-8 max-w-md text-[15px] lg:text-base text-background/75 leading-relaxed anim-fade-up"
              style={{ animationDelay: "400ms" }}
            >
              Makeup, brows, and nails by Alina Ustinova — Miami-based artist
              with {site.yearsExperience}+ years of international practice and
              gold at OMC Asia 2026 with Team USA.
            </p>

            <div
              className="mt-12 anim-fade-up"
              style={{ animationDelay: "600ms" }}
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-4 text-[12px] tracking-luxe uppercase hover:text-accent"
              >
                <span className="w-12 h-px bg-background group-hover:bg-accent group-hover:w-20 transition-all duration-500" />
                Begin Booking
              </Link>
            </div>
          </div>

          <p className="hidden lg:block absolute bottom-10 left-16 text-[10px] tracking-luxe uppercase text-background/40">
            Est. 2019 · Miami, FL
          </p>
        </div>

        {/* RIGHT — photo */}
        <div className="relative order-1 lg:order-2 h-[420px] lg:h-full">
          <Image
            src="/images/alina-hero.jpg"
            alt="Alina Ustinova"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover anim-scale-in"
            style={{ filter: "contrast(1.05) saturate(0.9) brightness(0.96)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-foreground/5 pointer-events-none" />
          <p className="hidden lg:block absolute bottom-10 right-10 text-[10px] tracking-luxe uppercase text-background mix-blend-difference">
            Alina Ustinova · Beauty Artist
          </p>
        </div>
      </section>

      {/* MARQUEE — running achievement line */}
      <Marquee
        variant="dark"
        items={[
          "OMC Asia 2026 — Gold, Team USA",
          "Fantasy Lashes & Makeup",
          "Nail Aesthetics — Bronze",
          "International Beauty Champion",
          "Adaptive Line Balance Method",
          "Educator & Judge",
        ]}
      />

      {/* SIGNATURE SERVICES — visual cards */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
            <div className="max-w-xl">
              <p className="text-[11px] tracking-luxe uppercase text-accent mb-4">
                Signature Services
              </p>
              <h2 className="font-serif text-4xl lg:text-6xl font-light leading-[1.05]">
                Three crafts. <span className="italic">One vision.</span>
              </h2>
            </div>
            <Link
              href="/services"
              className="text-[11px] tracking-luxe uppercase text-muted hover:text-foreground self-start lg:self-end inline-flex items-center gap-3 group"
            >
              <span className="w-8 h-px bg-current group-hover:w-12 transition-all" />
              All Services
            </Link>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
            {[
              {
                num: "01",
                title: "Makeup",
                tag: "Bridal · Editorial · Lessons",
                desc: "Looks designed around the natural language of your features.",
                href: "/services#makeup",
                tone: "from-stone-800 to-stone-900",
              },
              {
                num: "02",
                title: "Brows",
                tag: "Shaping · Lamination · Henna",
                desc: "Engineered for symmetry and long-term form.",
                href: "/services#brows",
                tone: "from-amber-900 to-stone-900",
              },
              {
                num: "03",
                title: "Nails",
                tag: "Russian Manicure · Extensions",
                desc: "Championship-level finish, every appointment.",
                href: "/services#nails",
                tone: "from-rose-900 to-stone-900",
              },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <Link
                  href={s.href}
                  className="group block relative aspect-[3/4] overflow-hidden bg-foreground"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${s.tone} opacity-90 transition-opacity duration-700 group-hover:opacity-100`}
                  />
                  <div className="absolute inset-0 flex flex-col justify-between p-8 lg:p-10 text-background">
                    <div className="flex justify-between items-start">
                      <p className="text-[10px] tracking-luxe uppercase text-background/60">
                        {s.num}
                      </p>
                      <span className="text-[10px] tracking-luxe uppercase text-background/60 transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </div>

                    <div>
                      <p className="text-[10px] tracking-luxe uppercase text-accent mb-3">
                        {s.tag}
                      </p>
                      <h3 className="font-serif text-5xl lg:text-6xl font-light leading-none mb-4">
                        {s.title}
                      </h3>
                      <p className="text-sm text-background/75 max-w-[260px]">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="py-20 lg:py-28 bg-card border-y border-line">
        <Reveal className="mx-auto max-w-4xl px-6 lg:px-10 text-center">
          <p className="text-[11px] tracking-luxe uppercase text-accent mb-8">
            Philosophy
          </p>
          <p className="font-serif text-3xl lg:text-5xl font-light leading-[1.25]">
            &ldquo;Beauty is not a finish. It is a discipline — of light, line,
            and patience. My work is to find what is already there, and let it
            speak.&rdquo;
          </p>
          <p className="mt-10 text-[11px] tracking-luxe uppercase text-muted">
            Alina Ustinova
          </p>
        </Reveal>
      </section>

      {/* ACADEMY — split with image */}
      <section className="grid lg:grid-cols-2 min-h-[640px]">
        <Reveal as="div" className="bg-foreground text-background flex items-center px-8 lg:px-16 py-20">
          <div className="max-w-md">
            <p className="text-[11px] tracking-luxe uppercase text-accent mb-6">
              Ustinova Academy
            </p>
            <h2 className="font-serif text-4xl lg:text-6xl font-light leading-[1.05]">
              Train where champions train.
            </h2>
            <p className="mt-6 text-background/75 leading-relaxed">
              Three intensive programs for serious beauty professionals: Makeup
              Mastery, Brow Architecture, and Championship Preparation.
            </p>
            <Link
              href="/academy"
              className="group mt-10 inline-flex items-center gap-4 text-[12px] tracking-luxe uppercase hover:text-accent"
            >
              <span className="w-12 h-px bg-background group-hover:bg-accent group-hover:w-20 transition-all duration-500" />
              Explore Courses
            </Link>
          </div>
        </Reveal>

        <Reveal as="ul" delay={150} className="bg-card divide-y divide-line border-l border-line">
          {[
            { name: "Makeup Mastery", level: "Foundation → Advanced", code: "01" },
            { name: "Brow Architecture", level: "Shaping · Lamination · Henna", code: "02" },
            { name: "Championship Preparation", level: "Competition coaching", code: "03" },
          ].map((c) => (
            <li
              key={c.name}
              className="flex-1 flex items-center px-8 lg:px-12 py-10 hover:bg-accent-soft/30 transition-colors group"
            >
              <div className="flex-1 flex items-baseline gap-6">
                <span className="text-[10px] tracking-luxe uppercase text-muted">
                  {c.code}
                </span>
                <div>
                  <p className="font-serif text-2xl lg:text-3xl font-light">
                    {c.name}
                  </p>
                  <p className="text-[11px] tracking-luxe uppercase text-muted mt-2">
                    {c.level}
                  </p>
                </div>
              </div>
              <span className="text-accent text-xl group-hover:translate-x-2 transition-transform">
                →
              </span>
            </li>
          ))}
        </Reveal>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <Reveal className="mx-auto max-w-3xl px-6 lg:px-10 text-center">
          <p className="text-[11px] tracking-luxe uppercase text-accent mb-6">
            Reserve a Session
          </p>
          <h2 className="font-serif text-4xl lg:text-6xl font-light leading-[1.05]">
            Appointments are by request.
          </h2>
          <p className="mt-6 text-foreground/75 max-w-xl mx-auto">
            Share a few details and Alina will respond personally within 24
            hours.
          </p>
          <Link
            href="/contact"
            className="group mt-10 inline-flex items-center gap-4 text-[12px] tracking-luxe uppercase hover:text-accent"
          >
            <span className="w-12 h-px bg-foreground group-hover:bg-accent group-hover:w-20 transition-all duration-500" />
            Begin Booking
          </Link>
        </Reveal>
      </section>
    </>
  );
}
