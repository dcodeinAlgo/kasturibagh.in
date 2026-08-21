import { CoverImage } from "@/components/CoverImage";
import { CtaLink } from "@/components/CtaLink";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { photos } from "@/lib/images";
import { whatsappUrl } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Pool, gardens, amphitheatre and courtyards at Kasturi Bagh — the luxury wedding resort in Jagatpura, Jaipur.",
};

export default function ExperiencePage() {
  return (
    <main id="main">
      <PageHero
        image={photos.poolDay}
        eyebrow="Experience"
        title="Water, garden, evening light."
        objectPosition="center 80%"
      >
        A swimming pool in a white-arched court. Lawns and pavilions. An
        amphitheatre that glows gold after sunset.
      </PageHero>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-12 md:gap-12 md:px-10 md:py-24">
          <Reveal className="md:col-span-6">
            <CoverImage
              src={photos.poolDusk.src}
              alt={photos.poolDusk.alt}
                className="aspect-[4/3] md:aspect-[4/5]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Reveal>
          <Reveal delay={1} className="md:col-span-6 md:pl-8">
            <SectionHeading eyebrow="The pool" title="Still water, held by the court.">
              The pool sits in the Heritage Courtyard, reflecting the pavilion
              and the last colour of the sky. By day it is turquoise against
              white scalloped walls; at dusk it becomes a dark mirror.
            </SectionHeading>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-16 md:px-10 md:py-24">
          <SectionHeading eyebrow="Grounds" title="Gardens, pavilions, a royal aangan." />
          <div className="mt-12 grid gap-4 md:grid-cols-12">
            <div className="md:col-span-8">
              <CoverImage
                src={photos.gardenPavilion.src}
                alt={photos.gardenPavilion.alt}
                className="aspect-[16/10]"
                sizes="(max-width: 768px) 100vw, 66vw"
              />
            </div>
            <div className="grid gap-4 md:col-span-4">
              <CoverImage
                src={photos.mehfil.src}
                alt={photos.mehfil.alt}
                className="aspect-[4/5] md:h-full"
                sizes="33vw"
              />
            </div>
          </div>
          <p className="mt-8 max-w-2xl text-muted">
            Mehfil-e-Khaas stands in the gardens — an open pavilion among palms
            and hedges. The Royal Aangan is the evening courtyard: lawn, stone
            and a cream house lit from within.
          </p>
        </div>
      </section>

      <section className="relative isolate min-h-[70vh] text-ivory">
        <CoverImage
          src={photos.amphitheatre.src}
          alt={photos.amphitheatre.alt}
          className="absolute inset-0"
          objectPosition="center 70%"
        />
        <div className="absolute inset-0 bg-ink/40" />
        <div className="relative mx-auto flex min-h-[62svh] max-w-[1440px] flex-col justify-end px-4 py-16 pb-24 sm:px-6 md:min-h-[70vh] md:px-10">
          <p className="text-[0.68rem] uppercase tracking-[0.32em] text-sand">Amphitheatre</p>
          <h2 className="mt-3 max-w-2xl font-display text-[2.2rem] leading-[1.1] sm:text-5xl md:text-6xl">
            Gold against a blue hour sky.
          </h2>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 md:grid-cols-3 md:px-10 md:py-24">
          <div>
            <CoverImage
              src={photos.marbleCorridor.src}
              alt={photos.marbleCorridor.alt}
              className="aspect-[4/3] sm:aspect-[3/4]"
              sizes="33vw"
            />
            <p className="mt-4 font-display text-2xl">Marble corridors</p>
            <p className="mt-2 text-sm text-muted">
              Scalloped arches, jali screens and chandeliers — a Jaipur
              colonnade in stone.
            </p>
          </div>
          <div>
            <CoverImage
              src={photos.nightArches.src}
              alt={photos.nightArches.alt}
              className="aspect-[4/3] sm:aspect-[3/4]"
              sizes="33vw"
            />
            <p className="mt-4 font-display text-2xl">Night colonnade</p>
            <p className="mt-2 text-sm text-muted">
              White arches and a gold dome after dark, looking across the
              grounds.
            </p>
          </div>
          <div>
            <CoverImage
              src={photos.welcomeVintage.src}
              alt={photos.welcomeVintage.alt}
              className="aspect-[4/3] sm:aspect-[3/4]"
              objectPosition="center 70%"
              sizes="33vw"
            />
            <p className="mt-4 font-display text-2xl">Arrival</p>
            <p className="mt-2 text-sm text-muted">
              A vintage welcome car against the garden — the first impression
              of the house.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ink text-ivory">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 py-14 pb-28 sm:px-6 md:flex-row md:items-end md:px-10">
          <h2 className="max-w-xl font-display text-[2.1rem] sm:text-4xl md:text-5xl">
            Walk the grounds with us.
          </h2>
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
