import { CoverImage } from "@/components/CoverImage";

type Props = {
  image: { src: string; alt: string };
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  objectPosition?: string;
};

export function PageHero({ image, eyebrow, title, children, objectPosition }: Props) {
  return (
    <section className="relative isolate min-h-[78svh] text-ivory sm:min-h-[68vh]">
      <CoverImage
        src={image.src}
        alt={image.alt}
        className="absolute inset-0"
        priority
        objectPosition={objectPosition}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/35 to-ink/25" />
      <div className="relative mx-auto flex min-h-[78svh] max-w-[1440px] flex-col justify-end px-4 pb-24 pt-28 sm:px-6 sm:min-h-[68vh] sm:pb-16 md:px-10 md:pb-20 md:pt-32">
        {eyebrow ? (
          <p className="text-[0.62rem] uppercase tracking-[0.18em] text-sand sm:text-[0.7rem] sm:tracking-[0.32em]">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-full font-display text-[2.35rem] leading-[1.08] sm:text-5xl md:text-7xl">
          {title}
        </h1>
        {children ? (
          <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ivory/80 sm:mt-5 sm:text-base">
            {children}
          </p>
        ) : null}
      </div>
    </section>
  );
}
