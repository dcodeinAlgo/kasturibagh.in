import { CoverImage } from "@/components/CoverImage";
import { CtaLink } from "@/components/CtaLink";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { photos } from "@/lib/images";
import { whatsappPrefill, whatsappUrl } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "Dining at Kasturi Bagh is planned with your celebration — in the hall and across the lawns in Jagatpura, Jaipur.",
};

export default function DiningPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.banquetHall}
        eyebrow="Dining"
        title="The hall, dressed for the table."
      >
        Dining here belongs to the occasion. The indoor hall and outdoor
        pavilions are set for feasts, receptions and long evenings — arranged
        with the house, not from a public menu.
      </PageHero>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-2 md:gap-12 md:px-10 md:py-24">
          <Reveal>
            <SectionHeading eyebrow="Hospitality" title="A setting, not a published kitchen.">
              Kasturi Bagh hosts dining as part of weddings, birthdays and
              other gatherings. Cuisine, service style and the shape of the
              table are discussed when you enquire. We do not list dishes or
              plate prices on this site.
            </SectionHeading>
            <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
              <CtaLink href="/enquire">Enquire About Dining</CtaLink>
              <CtaLink href={whatsappUrl(whatsappPrefill("dining"))} variant="ghost" external>
                Chat on WhatsApp
              </CtaLink>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <CoverImage
              src={photos.radianceRoyalty.src}
              alt={photos.radianceRoyalty.alt}
              className="aspect-[4/3] md:aspect-[4/5]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-[1440px] gap-4 px-4 py-14 sm:px-6 md:grid-cols-2 md:px-10">
          <CoverImage
            src={photos.perfectVenue.src}
            alt={photos.perfectVenue.alt}
            className="aspect-[4/3] md:aspect-[4/5]"
            sizes="50vw"
          />
          <CoverImage
            src={photos.charmingGrandeur.src}
            alt={photos.charmingGrandeur.alt}
            className="aspect-[4/3] md:aspect-[4/5]"
            sizes="50vw"
          />
        </div>
        <div className="mx-auto max-w-[1440px] px-4 pb-24 sm:px-6 md:px-10 md:pb-20">
          <p className="max-w-2xl text-muted">
            Outdoor pavilions and lawns can hold a dinner under drapes and
            chandeliers. Indoor, the hall is arranged in lounge seating toward
            a lit stage — a room made for a long night of hospitality.
          </p>
        </div>
      </section>
    </main>
  );
}
