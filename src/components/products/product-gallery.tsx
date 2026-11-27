"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductImage } from "@/data/types";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [i, setI] = useState(0);
  const n = images.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const cur = images[i];
  if (!cur) return null;

  return (
    <div className="grid gap-3 lg:grid-cols-[5.5rem_1fr] lg:gap-4">
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-card bg-sand lg:order-2"
        role="group" aria-roledescription="carousel" aria-label={`${name} photographs`}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
      >
        {images.map((im, k) => (
          <Image
            key={im.src} src={im.src} alt={im.alt} fill priority={k === 0}
            sizes="(min-width:1024px) 46vw, 100vw" quality={82}
            className={cn("object-cover transition-opacity duration-700", k === i ? "opacity-100" : "opacity-0")}
            aria-hidden={k !== i}
          />
        ))}
        {n > 1 && (
          <>
            <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-ink backdrop-blur transition-colors hover:bg-ink hover:text-ivory">
              <ChevronLeft className="size-5" strokeWidth={1.4} />
            </button>
            <button type="button" aria-label="Next photo" onClick={() => go(1)} className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-ink backdrop-blur transition-colors hover:bg-ink hover:text-ivory">
              <ChevronRight className="size-5" strokeWidth={1.4} />
            </button>
            <p className="absolute bottom-3 left-3 rounded-full bg-ivory/90 px-2.5 py-1 text-xs tabular-nums text-ink" aria-live="polite">{i + 1} / {n}</p>
          </>
        )}
      </div>

      {n > 1 && (
        <ul className="no-scrollbar flex gap-2.5 overflow-x-auto lg:order-1 lg:flex-col lg:overflow-y-auto lg:overflow-x-visible" aria-label="Choose photo">
          {images.map((im, k) => (
            <li key={im.src} className="w-[4.5rem] shrink-0 lg:w-full">
              <button
                type="button" onClick={() => setI(k)} aria-label={`Show photo ${k + 1}`} aria-current={k === i}
                className={cn("relative block aspect-[4/5] w-full overflow-hidden rounded-field bg-sand outline-offset-2 transition-opacity", k === i ? "opacity-100 ring-1 ring-ink ring-offset-2 ring-offset-ivory" : "opacity-60 hover:opacity-100")}
              >
                <Image src={im.src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
