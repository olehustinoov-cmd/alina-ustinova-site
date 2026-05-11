import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line mt-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid gap-12 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="font-serif text-3xl">{site.name}</p>
          <p className="mt-3 text-sm text-muted max-w-sm">
            Beauty artist based in {site.location}. Makeup, brows, and nails by
            appointment.
          </p>
          <p className="mt-4 text-xs text-muted tracking-luxe uppercase">
            Languages · {site.languages.join(" · ")}
          </p>
        </div>

        <div>
          <p className="text-xs tracking-luxe uppercase text-muted mb-4">
            Visit
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/services" className="hover:text-accent transition-colors">
                Services
              </Link>
            </li>
            <li>
              <Link href="/academy" className="hover:text-accent transition-colors">
                Academy
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="hover:text-accent transition-colors">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-accent transition-colors">
                Booking
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-accent transition-colors">
                Terms & Privacy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-luxe uppercase text-muted mb-4">
            Contact
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={site.phoneHref}
                className="hover:text-accent transition-colors"
              >
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                Instagram
              </a>
            </li>
            <li className="text-muted">{site.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p className="tracking-luxe uppercase">Miami · By Appointment</p>
        </div>
      </div>
    </footer>
  );
}
