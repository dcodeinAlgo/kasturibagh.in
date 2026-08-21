import { CoverImage } from "@/components/CoverImage";
import { CtaLink } from "@/components/CtaLink";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { photos } from "@/lib/images";
import { site, whatsappPrefill, whatsappUrl } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stay",
  description:
    "Guest rooms at Kasturi Bagh look onto the courtyard and pool in Jagatpura, Jaipur. Enquire for overnight stays around your celebration.",
};

export default function StayPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.heritageCourtyard}
        eyebrow="Stay"
        title="Rooms on the courtyard."
      >
        Overnight hospitality on the same grounds as the lawns and hall — for
        wedding families and guests who wish to remain after the evening.
      </PageHero>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-12 md:gap-12 md:px-10 md:py-24">
          <Reveal className="md:col-span-5">
            <SectionHeading eyebrow="Accommodation" title="Sleep where the celebration is held.">
              The guest wing sits beside the pool in the Heritage Courtyard.
              Windows glow at dusk; the water holds the last of the sky. Room
              types, occupancy and rates are shared on enquiry — we do not
              publish availability or prices here.
            </SectionHeading>
            <ul className="mt-8 space-y-3 text-sm text-muted">
              <li>Guest rooms overlooking the courtyard and pool</li>
              <li>On the grounds of the wedding resort</li>
              <li>Planned around your dates and gathering</li>
            </ul>
            <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
              <CtaLink href="/enquire">Enquire About This Stay</CtaLink>
              <CtaLink href={whatsappUrl(whatsappPrefill("stay"))} variant="ghost" external>
                Ask About Availability
              </CtaLink>
            </div>
          </Reveal>
          <Reveal delay={1} className="md:col-span-7">
            <CoverImage
              src={photos.calmHorizon.src}
              alt={photos.calmHorizon.alt}
              className="aspect-[16/11]"
              sizes="(max-width: 768px) 100vw, 58vw"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-[1440px] gap-4 px-5 py-16 md:grid-cols-2 md:px-10 md:py-20">
          <CoverImage
            src={photos.guestWing.src}
            alt={photos.guestWing.alt}
            className="aspect-[4/3] md:aspect-[4/5] md:min-h-[640px]"
            sizes="50vw"
          />
          <div className="grid gap-4">
            <CoverImage
              src={photos.dreamlike.src}
              alt={photos.dreamlike.alt}
              className="aspect-[16/10] md:h-full"
              sizes="50vw"
            />
            <CoverImage
              src={photos.lawnCottage.src}
              alt={photos.lawnCottage.alt}
              className="aspect-[16/10] md:h-full"
              sizes="50vw"
            />
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-5 md:py-28">
          <p className="font-display text-[2rem] sm:text-3xl md:text-5xl">
            Tell us who is staying, and when.
          </p>
          <p className="mt-4 text-muted">
            Call {site.phone.display} or send an enquiry. There is no online
            booking.
          </p>
          <div className="mt-8 flex justify-center">
            <CtaLink href="/enquire" className="sm:w-auto">Plan Your Stay</CtaLink>
          </div>
        </div>
      </section>
    </main>
  );
}
