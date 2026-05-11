import PageHeader from "@/components/PageHeader";
import BookingForm from "@/components/BookingForm";
import { site } from "@/lib/site";

export const metadata = { title: "Contact & Booking — Alina Ustinova" };

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Reserve your appointment."
        intro="Share a few details below. Alina will respond personally within 24 hours to confirm availability and answer questions."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-10 grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 space-y-10">
            <div>
              <p className="text-xs tracking-luxe uppercase text-muted mb-3">
                Direct
              </p>
              <a
                href={site.phoneHref}
                className="font-serif text-3xl block hover:text-accent transition-colors"
              >
                {site.phone}
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif text-2xl block mt-3 hover:text-accent transition-colors"
              >
                @{site.instagram}
              </a>
            </div>

            <div>
              <p className="text-xs tracking-luxe uppercase text-muted mb-3">
                Studio
              </p>
              <p className="text-lg">{site.location}</p>
              <p className="text-sm text-muted mt-2">
                Exact address shared upon booking confirmation.
              </p>
            </div>

            <div>
              <p className="text-xs tracking-luxe uppercase text-muted mb-3">
                Hours
              </p>
              <p className="text-sm leading-relaxed">
                Tuesday – Saturday<br />
                10:00 – 19:00<br />
                <span className="text-muted">Sunday & Monday by request</span>
              </p>
            </div>

            <div>
              <p className="text-xs tracking-luxe uppercase text-muted mb-3">
                Languages
              </p>
              <p className="text-sm">{site.languages.join(" · ")}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
