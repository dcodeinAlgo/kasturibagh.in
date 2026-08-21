import { CoverImage } from "@/components/CoverImage";
import { CtaLink } from "@/components/CtaLink";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { photos } from "@/lib/images";
import { site, whatsappUrl } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: `${site.name} | ${site.tagline}, ${site.city}`,
  description: site.description,
};

export default function HomePage() {
  return (
    <main id="main">
      <section className="relative isolate min-h-dvh text-ivory">
        <CoverImage
          src={photos.hero.src}
          alt={photos.hero.alt}
          className="absolute inset-0"
          priority
          objectPosition="center 62%"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/20 to-ink/75" />
        <div className="relative mx-auto flex min-h-dvh max-w-[1440px] flex-col justify-end px-4 pb-[7.5rem] pt-28 sm:px-6 sm:pb-16 md:px-10 md:pb-24 md:pt-32">
          <p className="max-w-[18rem] text-[0.62rem] uppercase leading-relaxed tracking-[0.16em] text-sand sm:max-w-none sm:text-[0.7rem] sm:tracking-[0.28em]">
            The Luxury Wedding Resort · Jaipur
          </p>
          <h1 className="mt-4 max-w-full font-display text-[2.7rem] leading-[0.98] sm:text-[3.4rem] md:text-8xl lg:text-[7.2rem]">
            Kasturi Bagh
          </h1>
          <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-ivory/85 sm:mt-6 sm:text-base md:text-lg">
            An expansive venue for weddings, birthdays and other gatherings —
            lawns, a hall, and a courtyard that holds the evening.
          </p>
          <div className="mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:max-w-none sm:flex-row">
            <CtaLink href="#resort" variant="light">
              Explore the Resort
            </CtaLink>
            <CtaLink href="/enquire" variant="gold">
              Enquire Now
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-[1440px] items-end gap-8 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-12 md:px-10 md:py-28">
          <Reveal className="min-w-0 md:col-span-7">
            <p className="font-display text-[2.05rem] leading-[1.18] text-ink sm:text-4xl md:text-6xl lg:text-[4.4rem]">
              A quiet courtyard.
              <br />
              A hall for gathering.
              <br />
              Lawns for celebration.
            </p>
          </Reveal>
          <Reveal delay={2} className="md:col-span-5 md:pb-2">
            <p className="text-[0.68rem] uppercase tracking-[0.28em] text-gold">
              Jagatpura, Jaipur
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              On Airport Road in Village Tilawala, Kasturi Bagh is a luxury
              wedding resort set for large occasions and overnight hospitality.
              Guests on Google rate the property {site.google.rating} from{" "}
              {site.google.reviewCount.toLocaleString("en-IN")} reviews.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="resort" className="bg-cream">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-14 sm:px-6 sm:py-16 md:grid-cols-12 md:px-10 md:py-24">
          <Reveal className="img-zoom md:col-span-7">
            <CoverImage
              src={photos.royalAanganWide.src}
              alt={photos.royalAanganWide.alt}
              className="aspect-[4/5] md:aspect-[5/4]"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
          </Reveal>
          <Reveal delay={1} className="md:col-span-5 md:pl-6">
            <SectionHeading eyebrow="The Resort" title="A place to stay. A place to celebrate.">
              The Royal Aangan opens onto lawn, water and a cream pavilion at
              dusk. Around it: guest rooms, gardens, an amphitheatre, and a hall
              dressed for ceremony. The architecture is Rajasthani in its
              arches and jali, contemporary in its light.
            </SectionHeading>
            <div className="mt-8">
              <CtaLink href="/experience">Discover the Resort</CtaLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHeading eyebrow="Named places" title="Spaces with a presence.">
              These are the settings as the property presents them — courtyards,
              pavilions and a hall, each with its own evening character.
            </SectionHeading>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <Link href="/experience" className="group block">
                <div className="img-zoom">
                  <CoverImage
                    src={photos.heritageCourtyard.src}
                    alt={photos.heritageCourtyard.alt}
                    className="aspect-[16/11]"
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                </div>
                <p className="mt-4 font-display text-3xl">Heritage Courtyard</p>
                <p className="mt-1 text-sm text-muted">
                  Pool, guest wing and warm facade light.
                </p>
              </Link>
            </Reveal>
            <div className="grid gap-6 md:col-span-5">
              <Reveal delay={1}>
                <Link href="/events" className="group block">
                  <div className="img-zoom">
                    <CoverImage
                      src={photos.mehfil.src}
                      alt={photos.mehfil.alt}
                      className="aspect-[16/10]"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                  </div>
                  <p className="mt-3 font-display text-2xl">Mehfil-e-Khaas</p>
                  <p className="mt-1 text-sm text-muted">
                    An open garden pavilion for gathering.
                  </p>
                </Link>
              </Reveal>
              <Reveal delay={2}>
                <Link href="/experience" className="group block">
                  <div className="img-zoom">
                    <CoverImage
                      src={photos.amphitheatre.src}
                      alt={photos.amphitheatre.alt}
                      className="aspect-[16/10]"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                  </div>
                  <p className="mt-3 font-display text-2xl">Amphitheatre</p>
                  <p className="mt-1 text-sm text-muted">
                    Gold-lit architecture at blue hour.
                  </p>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-ivory">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-14 sm:px-6 sm:py-16 md:grid-cols-12 md:px-10 md:py-0">
          <div className="md:col-span-5 md:py-24">
            <Reveal>
              <p className="text-[0.68rem] uppercase tracking-[0.32em] text-gold-soft">Stay</p>
              <h2 className="mt-4 font-display text-[2.1rem] leading-[1.12] sm:text-4xl md:text-5xl">
                Sleep on the grounds of the celebration.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ivory/70">
                Guest rooms look onto the courtyard and pool. Stay is planned
                around your occasion — enquire for rooms, dates and how the
                house can host your family overnight.
              </p>
              <div className="mt-8">
                <CtaLink href="/stay" variant="light">
                  View Stay
                </CtaLink>
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <CoverImage
              src={photos.guestWing.src}
              alt={photos.guestWing.alt}
              className="aspect-[16/11] md:min-h-[560px]"
              sizes="(max-width: 768px) 100vw, 55vw"
            />
          </div>
        </div>
      </section>

      <section className="relative isolate min-h-[80vh] text-ivory">
        <CoverImage
          src={photos.weddingEntry.src}
          alt={photos.weddingEntry.alt}
          className="absolute inset-0"
          objectPosition="center 40%"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="relative mx-auto flex min-h-[72svh] max-w-[1440px] flex-col justify-end px-4 py-16 pb-24 sm:px-6 md:min-h-[80vh] md:px-10 md:pb-20">
          <Reveal>
            <p className="text-[0.68rem] uppercase tracking-[0.32em] text-sand">
              Weddings &amp; events
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-[2.35rem] leading-[1.08] sm:text-5xl md:text-7xl">
              Gather. Celebrate. Remember.
            </h2>
            <p className="mt-5 max-w-lg text-base text-ivory/80">
              Lawns and a hall for weddings, birthdays and other parties —
              dressed in florals, light and the scale of a Jaipur evening.
            </p>
            <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
              <CtaLink href="/events" variant="light">
                Explore Events
              </CtaLink>
              <CtaLink href="/enquire" variant="gold">
                Plan Your Event
              </CtaLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-14 sm:px-6 sm:py-16 md:grid-cols-2 md:px-10 md:py-24">
          <Reveal>
            <CoverImage
              src={photos.radianceRoyalty.src}
              alt={photos.radianceRoyalty.alt}
              className="aspect-[4/5] md:aspect-[4/5] max-md:aspect-[4/3]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Reveal>
          <Reveal delay={1}>
            <SectionHeading eyebrow="Dining" title="The table is part of the occasion.">
              Celebrations at Kasturi Bagh are hosted with dining in the hall
              and across the lawns. Menus and arrangements are planned with
              the house — enquire for the table that suits your gathering.
            </SectionHeading>
            <div className="mt-8">
              <CtaLink href="/dining" variant="ghost">
                Enquire About Dining
              </CtaLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-16 md:px-10 md:py-24">
          <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
            <SectionHeading eyebrow="Gallery" title="The property, as it looks." />
            <CtaLink href="/gallery" variant="ghost" className="hidden shrink-0 md:inline-flex">
              Open Gallery
            </CtaLink>
          </div>
          <GalleryGrid preview={8} />
          <div className="mt-8 md:hidden">
            <CtaLink href="/gallery" variant="ghost">
              Open Gallery
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-14 sm:px-6 sm:py-16 md:grid-cols-12 md:gap-12 md:px-10 md:py-24">
          <div className="md:col-span-5">
            <SectionHeading eyebrow="Location" title="Airport Road, Jagatpura.">
              {site.address.formatted}
            </SectionHeading>
            <p className="mt-4 text-sm text-muted">
              {site.hours.label} · {site.hours.closes}
            </p>
            <p className="mt-2 text-sm text-muted">{site.hours.note}</p>
            <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
              <CtaLink href={site.mapsSearchUrl} external>
                Get Directions
              </CtaLink>
              <CtaLink href={`tel:${site.phone.tel}`} variant="ghost" external>
                Call {site.phone.display}
              </CtaLink>
            </div>
          </div>
          <div className="md:col-span-7">
            <a
              href={site.mapsSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="block overflow-hidden"
              aria-label="Open Kasturi Bagh in Google Maps"
            >
              <CoverImage
                src={photos.outdoorCourt.src}
                alt="The open courtyard at Kasturi Bagh, Jaipur"
                className="aspect-[16/10]"
                sizes="(max-width: 768px) 100vw, 55vw"
              />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-teal text-ivory">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 py-14 pb-28 sm:px-6 sm:py-16 md:flex-row md:items-end md:px-10 md:py-20">
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.18em] text-sand sm:tracking-[0.32em]">Plan your stay</p>
            <h2 className="mt-3 max-w-xl font-display text-[2.1rem] leading-[1.12] sm:text-4xl md:text-6xl">
              Tell us about the day you are imagining.
            </h2>
          </div>
          <div className="flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
            <CtaLink href="/enquire" variant="gold">
              Enquire Now
            </CtaLink>
            <CtaLink href={whatsappUrl()} variant="light" external>
              Chat on WhatsApp
            </CtaLink>
          </div>
        </div>
      </section>
    </main>
  );
}
