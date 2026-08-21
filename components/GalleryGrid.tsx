"use client";

import { gallery, type GalleryImage } from "@/lib/images";
import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";

type Props = {
  images?: GalleryImage[];
  preview?: number;
};

export function GalleryGrid({ images = gallery, preview }: Props) {
  const shown = preview ? images.slice(0, preview) : images;
  const [index, setIndex] = useState<number | null>(null);
  const labelId = useId();
  const touchX = useRef<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(() => {
    setIndex((current) => {
      if (current === null) return current;
      return (current + 1) % shown.length;
    });
  }, [shown.length]);
  const prev = useCallback(() => {
    setIndex((current) => {
      if (current === null) return current;
      return (current - 1 + shown.length) % shown.length;
    });
  }, [shown.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      const key = event.key;
      if (key === "Escape") {
        close();
        return;
      }
      if (key === "ArrowRight") {
        next();
        return;
      }
      if (key === "ArrowLeft") {
        prev();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, next, prev]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-12 md:gap-4">
        {shown.map((image, i) => {
          const featured = i === 0;
          const span =
            image.span === "wide"
              ? "md:col-span-7 aspect-[4/5] sm:aspect-[16/11]"
              : image.span === "tall"
                ? "md:col-span-5 aspect-[4/5]"
                : "md:col-span-5 aspect-[4/5] sm:aspect-[5/4]";
          return (
            <li
              key={`${image.src}-${i}`}
              className={`${featured ? "col-span-2 aspect-[16/11] md:col-span-7" : "col-span-1 min-h-[140px]"} ${featured ? "" : span}`}
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="img-zoom group relative block h-full min-h-[140px] w-full overflow-hidden"
                aria-label={`Open image: ${image.alt}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="pointer-events-none absolute inset-0 bg-ink/0 transition duration-700 group-hover:bg-ink/20" />
              </button>
            </li>
          );
        })}
      </ul>

      {index !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelId}
          className="fixed inset-0 z-[70] flex flex-col bg-ink/94 pt-[env(safe-area-inset-top)]"
          onClick={close}
          onTouchStart={(event) => {
            touchX.current = event.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchX.current === null) return;
            const dx = (event.changedTouches[0]?.clientX ?? 0) - touchX.current;
            touchX.current = null;
            if (dx > 48) prev();
            if (dx < -48) next();
          }}
        >
          <p id={labelId} className="sr-only">
            {shown[index].alt}
          </p>
          <div className="flex items-center justify-between px-4 py-3">
            <p className="text-[0.65rem] uppercase tracking-[0.18em] text-ivory/60">
              {index + 1} / {shown.length}
            </p>
            <button
              type="button"
              onClick={close}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-[0.7rem] uppercase tracking-[0.2em] text-ivory"
            >
              Close
            </button>
          </div>
          <div
            className="relative mx-auto min-h-0 w-full flex-1 px-3"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={shown[index].src}
              alt={shown[index].alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>
          <p className="px-5 pb-2 pt-3 text-center text-xs leading-relaxed text-ivory/70">
            {shown[index].alt}
          </p>
          <div className="flex gap-3 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="inline-flex min-h-12 flex-1 items-center justify-center border border-ivory/30 text-[0.68rem] uppercase tracking-[0.18em] text-ivory"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="inline-flex min-h-12 flex-1 items-center justify-center border border-ivory/30 text-[0.68rem] uppercase tracking-[0.18em] text-ivory"
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
