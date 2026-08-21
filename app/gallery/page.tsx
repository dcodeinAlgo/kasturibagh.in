import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { photos } from "@/lib/images";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photography of Kasturi Bagh — courtyards, pool, hall, lawns and wedding evenings in Jagatpura, Jaipur.",
};

export default function GalleryPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.marbleCorridor}
        eyebrow="Gallery"
        title="The house, in light."
      >
        Courtyards, water, the hall and the night. Open any image for a closer
        look.
      </PageHero>
      <section className="bg-ivory">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 md:px-10 md:py-20">
          <GalleryGrid />
        </div>
      </section>
    </main>
  );
}
