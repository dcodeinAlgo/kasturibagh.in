import { CoverImage } from "@/components/CoverImage";
import { CtaLink } from "@/components/CtaLink";
import { EnquiryForm } from "@/components/EnquiryForm";
import { photos } from "@/lib/images";
import { site, whatsappUrl } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enquire",
  description:
    "Enquire with Kasturi Bagh in Jaipur for stays, weddings, birthdays and dining. Call or chat on WhatsApp.",
};

export default function EnquirePage() {
  return (
    <main id="main">
      <section className="bg-ivory pt-[calc(6.5rem+env(safe-area-inset-top))] md:pt-32">
        <div className="mx-auto grid max-w-[1440px] items-start gap-10 px-4 pb-28 sm:px-6 md:grid-cols-12 md:gap-16 md:px-10 md:pb-28">
          <div className="md:col-span-5">
            <p className="text-[0.68rem] uppercase tracking-[0.18em] text-gold sm:tracking-[0.32em]">
              Plan your stay
            </p>
            <h1 className="mt-4 font-display text-[2.4rem] leading-[1.08] sm:text-5xl md:text-6xl">Enquire with the house.</h1>
            <p className="mt-5 text-muted">
              There is no online booking. Share your dates and the nature of
              your gathering — we will continue the conversation on WhatsApp or
              by phone.
            </p>
            <div className="mt-8 space-y-4 text-sm">
              <p>
                <a href={`tel:${site.phone.tel}`} className="text-ink hover:text-gold">
                  {site.phone.display}
                </a>
              </p>
              <p className="text-muted">{site.address.formatted}</p>
              <p className="text-muted">
                {site.hours.label} · {site.hours.closes}
              </p>
            </div>
            <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
              <CtaLink href={whatsappUrl()} external>
                Chat on WhatsApp
              </CtaLink>
              <CtaLink href={`tel:${site.phone.tel}`} variant="ghost" external>
                Call
              </CtaLink>
              <CtaLink href={site.mapsSearchUrl} variant="ghost" external>
                Get Directions
              </CtaLink>
            </div>
            <div className="mt-10 hidden md:block">
              <CoverImage
                src={photos.royalAangan.src}
                alt={photos.royalAangan.alt}
                className="aspect-[4/5]"
                sizes="40vw"
              />
            </div>
          </div>
          <div className="border border-sand/70 bg-cream/40 p-5 sm:p-6 md:col-span-7 md:p-10">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
}
