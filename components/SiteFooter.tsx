import { nav, site, whatsappUrl } from "@/lib/site";
import Link from "next/link";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:grid-cols-12 md:px-10 md:py-20">
        <div className="md:col-span-5">
          <p className="font-display text-4xl">Kasturi Bagh</p>
          <p className="mt-2 text-[0.62rem] uppercase tracking-[0.16em] text-sand sm:tracking-[0.28em]">
            The Luxury Wedding Resort · Jaipur
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/70">
            An expansive venue for weddings, birthdays and other gatherings —
            lawns, a hall, and a courtyard that holds the evening.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-[0.68rem] uppercase tracking-[0.24em] text-gold-soft">Visit</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/enquire" className="hover:text-ivory">
                Enquire
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-[0.68rem] uppercase tracking-[0.24em] text-gold-soft">Contact</p>
          <address className="mt-4 not-italic text-sm leading-relaxed text-ivory/80">
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.city}, {site.address.state} {site.address.postalCode}
          </address>
          <p className="mt-4">
            <a href={`tel:${site.phone.tel}`} className="text-ivory hover:text-gold-soft">
              {site.phone.display}
            </a>
          </p>
          <p className="mt-1 text-sm text-ivory/65">
            {site.hours.label} · {site.hours.closes}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappUrl()}
              className="inline-flex min-h-11 items-center justify-center border border-ivory/30 px-4 py-2 text-[0.68rem] uppercase tracking-[0.16em] hover:border-ivory hover:bg-ivory hover:text-ink"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a
              href={site.mapsSearchUrl}
              className="inline-flex min-h-11 items-center justify-center border border-ivory/30 px-4 py-2 text-[0.68rem] uppercase tracking-[0.16em] hover:border-ivory hover:bg-ivory hover:text-ink"
              target="_blank"
              rel="noreferrer"
            >
              Google Maps
            </a>
            <a
              href={site.social.instagram}
              className="inline-flex min-h-11 items-center justify-center border border-ivory/30 px-4 py-2 text-[0.68rem] uppercase tracking-[0.16em] hover:border-ivory hover:bg-ivory hover:text-ink"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-ivory/10 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 py-5 pb-24 text-[0.7rem] text-ivory/45 sm:px-5 md:flex-row md:items-center md:justify-between md:px-10 md:pb-5">
          <p>
            © {year} {site.legalName}
          </p>
          <p>Jagatpura, Jaipur</p>
        </div>
      </div>
    </footer>
  );
}
