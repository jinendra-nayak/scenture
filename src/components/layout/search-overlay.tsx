"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { products } from "@/data/products";
import { collectionBySlug } from "@/data/collections";

export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    input.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return products.slice(0, 6);
    return products.filter((p) => `${p.name} ${p.tagline} ${p.description} ${collectionBySlug(p.collection)?.name ?? ""}`.toLowerCase().includes(t));
  }, [q]);

  return (
    <div data-lenis-prevent role="dialog" aria-modal="true" aria-label="Search candles" className="fixed inset-0 z-[70] bg-ivory">
      <div className="mx-auto flex h-full max-w-3xl flex-col px-5 pt-5 sm:px-8 sm:pt-10">
        <div className="flex items-center gap-3 border-b border-ink/30 pb-3">
          <Search className="size-5 text-mute" strokeWidth={1.5} />
          <input
            ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Search candles" aria-label="Search candles"
            className="h-11 w-full bg-transparent font-display text-2xl text-ink outline-none placeholder:text-mute/60 sm:text-3xl"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="-m-2 p-2 text-ink hover:text-accent">
            <X className="size-6" strokeWidth={1.4} />
          </button>
        </div>
        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-mute" aria-live="polite">
          {q.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Popular designs"}
        </p>
        <ul className="mt-2 flex-1 overflow-y-auto pb-10">
          {results.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} onClick={onClose} className="group flex items-center gap-4 border-b border-ink/10 py-3.5">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-card bg-sand">
                  {p.images[0] && <Image src={p.images[0].src} alt="" fill sizes="64px" className="object-cover" />}
                </span>
                <span className="min-w-0">
                  <span className="h-card block text-xl text-ink group-hover:text-accent">{p.name}</span>
                  <span className="block truncate text-sm text-mute">{collectionBySlug(p.collection)?.name}</span>
                </span>
              </Link>
            </li>
          ))}
          {results.length === 0 && <li className="py-10 text-center text-mute">No candles match “{q}”. Try another word.</li>}
        </ul>
      </div>
    </div>
  );
}
