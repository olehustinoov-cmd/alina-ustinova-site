import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata = { title: "Terms & Privacy — Alina Ustinova" };

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Privacy."
        intro="Plain-language summary of how appointments, payments, and personal information are handled."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-10 prose-content space-y-10">
          <Block
            title="1. Appointments & Deposits"
            body="A non-refundable deposit is required to confirm any appointment or course enrollment. The deposit is applied to the final balance of your service. Without a deposit, your time slot is not held."
          />
          <Block
            title="2. Cancellations & Rescheduling"
            body="Please notify us at least 48 hours in advance to reschedule. Cancellations within 48 hours of the appointment forfeit the deposit. No-shows are charged 100% of the booked service."
          />
          <Block
            title="3. Late Arrivals"
            body="If you arrive more than 15 minutes late, we may need to shorten or reschedule your service to respect the next client's appointment. Full pricing still applies."
          />
          <Block
            title="4. Photography"
            body="With your permission, we may photograph our work for portfolio, educational, and social media use. You may decline photography at any time without affecting your service."
          />
          <Block
            title="5. Health & Safety"
            body="Please notify us of any allergies, skin conditions, or medications before your appointment. We reserve the right to decline service when contraindications are present."
          />
          <Block
            title="6. Payment"
            body="We accept major credit cards, Zelle, and cash. Final balance is due at the end of your appointment. Prices listed on this site are starting points and may vary based on individual needs."
          />
          <Block
            title="7. Privacy"
            body="Information you submit through the booking form (name, email, phone, message) is used solely to respond to your request and manage your appointment. We do not sell or share your data with third parties. Data is retained only as long as needed to provide the service and meet legal requirements."
          />
          <Block
            title="8. Cookies"
            body="This website uses minimal, privacy-respecting analytics to understand visitor activity. No personally identifying information is collected without your explicit submission of the booking form."
          />
          <Block
            title="9. Contact"
            body={`Questions about these terms? Reach out by phone (${site.phone}) or via Instagram @${site.instagram}.`}
          />

          <p className="text-xs tracking-luxe uppercase text-muted pt-12 border-t border-line">
            Last updated: May 2026
          </p>
        </div>
      </section>
    </>
  );
}

function Block({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="font-serif text-2xl lg:text-3xl mb-4">{title}</h2>
      <p className="text-foreground/85 leading-relaxed">{body}</p>
    </div>
  );
}
