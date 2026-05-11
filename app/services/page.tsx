import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/site";

export const metadata = { title: "Services & Pricing — Alina Ustinova" };

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Bespoke beauty, by appointment."
        intro="Every service is private, unhurried, and tailored. Pricing reflects time, materials, and the highest professional standards in Miami."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-6 lg:px-10 space-y-24">
          {services.map((group, gi) => (
            <Reveal
              key={group.title}
              delay={gi * 60}
              as="div"
              className="scroll-mt-24"
            >
              <div
                id={group.title.toLowerCase()}
                className="flex items-end justify-between mb-10 pb-6 border-b border-line"
              >
                <h2 className="font-serif text-4xl lg:text-5xl font-light">
                  {group.title}
                </h2>
                <p className="text-xs tracking-luxe uppercase text-muted">
                  {group.items.length} services
                </p>
              </div>

              <ul className="divide-y divide-line">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="py-6 flex items-baseline justify-between gap-6 hover:text-accent transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-serif text-xl lg:text-2xl">
                        {item.name}
                      </p>
                      {item.note && (
                        <p className="text-xs tracking-luxe uppercase text-muted mt-1">
                          {item.note}
                        </p>
                      )}
                    </div>
                    <p className="font-serif text-xl lg:text-2xl text-accent whitespace-nowrap">
                      {item.price}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal as="div" className="pt-10 border-t border-line text-center">
            <p className="text-foreground/80 max-w-xl mx-auto">
              Pricing is a starting point — final quote is confirmed during the
              consultation. A non-refundable deposit secures your appointment.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-block text-[13px] tracking-luxe uppercase bg-foreground text-background px-8 py-4 hover:bg-accent hover:scale-[1.02]"
            >
              Request Booking
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
