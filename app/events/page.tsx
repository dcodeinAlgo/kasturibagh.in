import { CoverImage } from "@/components/CoverImage";
import { CtaLink } from "@/components/CtaLink";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { photos } from "@/lib/images";
import { whatsappPrefill, whatsappUrl } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Weddings & Events",
  description:
    "Kasturi Bagh is an expansive venue in Jaipur for weddings, birthdays and other parties — lawns and a hall. Plan your event with the house.",
};

const occasions = [
  { name: "Weddings", text: "Ceremonies, receptions and the days around them." },
  { name: "Birthdays", text: "Celebrations on the lawns or in the hall." },
  { name: "Gatherings", text: "Other parties hosted on the same grounds." },
] as const;

export default function EventsPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.mandap}
        eyebrow="Weddings & events"
        title="Gather. Celebrate. Remember."
      >
        An expansive venue for weddings, birthdays and other parties — lawns
        and a hall, dressed for the scale of a Jaipur evening.
      </PageHero>

      <section className="bg-ivory">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="The venue"
              title="Lawns. A hall. An entrance that announces the night."
            >
              The property is known for its open lawns and indoor hall. Entrances
              are built as a procession of florals and light. Capacities and
              event pricing are shared when you enquire — they are not listed
              here.
            </SectionHeading>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {occasions.map((item) => (
              <div key={item.name} className="border-t border-gold/40 pt-6">
                <h3 className="font-display text-3xl">{item.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <CoverImage
          src={photos.weddingEntry.src}
          alt={photos.weddingEntry.alt}
          className="aspect-[4/5] md:min-h-[70vh] md:aspect-auto"
          objectPosition="center 35%"
          sizes="50vw"
        />
        <CoverImage
          src={photos.radianceRoyalty.src}
          alt={photos.radianceRoyalty.alt}
          className="aspect-[4/5] md:min-h-[70vh] md:aspect-auto"
          sizes="50vw"
        />
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-12 md:gap-12 md:px-10 md:py-24">
          <Reveal className="md:col-span-5">
            <SectionHeading eyebrow="Outdoor" title="Pavilions, walkways, Mehfil-e-Khaas.">
              Night pavilions with red drapes. Illuminated arches. A garden
              mandap. The grounds are arranged for each celebration rather than
              kept as a single fixed set.
            </SectionHeading>
            <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
              <CtaLink href="/enquire">Plan Your Event</CtaLink>
              <CtaLink href={whatsappUrl(whatsappPrefill("wedding"))} variant="ghost" external>
                Enquire for Event Details
              </CtaLink>
            </div>
          </Reveal>
          <div className="grid gap-4 md:col-span-7 md:grid-cols-2">
            <CoverImage
              src={photos.charmingGrandeur.src}
              alt={photos.charmingGrandeur.alt}
              className="aspect-[4/3] md:aspect-[3/4]"
              sizes="33vw"
            />
            <CoverImage
              src={photos.regalAmbiance.src}
              alt={photos.regalAmbiance.alt}
              className="aspect-[4/3] md:aspect-[3/4]"
              sizes="33vw"
            />
          </div>
        </div>
      </section>

      <section className="relative isolate min-h-[75vh] text-ivory">
        <CoverImage
          src={photos.perfectVenue.src}
          alt={photos.perfectVenue.alt}
          className="absolute inset-0"
          objectPosition="center 40%"
        />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="relative mx-auto flex min-h-[62svh] max-w-[1440px] flex-col justify-end px-4 py-16 pb-24 sm:px-6 md:min-h-[75vh] md:px-10">
          <h2 className="max-w-3xl font-display text-[2.35rem] leading-[1.08] sm:text-5xl md:text-7xl">
            Celebrate your special day.
          </h2>
          <div className="mt-8">
            <CtaLink href="/enquire" variant="gold">
              Plan Your Event
            </CtaLink>
          </div>
        </div>
      </section>
    </main>
  );
}
