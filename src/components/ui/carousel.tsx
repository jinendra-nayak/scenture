"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Modern slider: native scroll-snap (touch swipe feels right on every phone), drag-to-scroll with a mouse,
 * prev/next buttons, keyboard-reachable items and a progress line. No scrollbar.
 */
export function Carousel({
  children, label, itemClassName = "w-[68%] sm:w-[42%] md:w-[31%] xl:w-[23.5%]",
}: { children: React.ReactNode; label: string; itemClassName?: string }) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [dragging, setDragging] = useState(false);
  const [state, setState] = useState({ prev: false, next: true, progress: 0 });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({ prev: el.scrollLeft > 4, next: el.scrollLeft < max - 4, progress: max <= 0 ? 1 : (el.scrollLeft + el.clientWidth) / el.scrollWidth });
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    return () => ro.disconnect();
  }, [measure]);

  const by = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });
  const btn = "flex size-11 items-center justify-center rounded-full border border-ink/30 text-ink transition-colors hover:bg-accent hover:text-white disabled:pointer-events-none disabled:opacity-30";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={track}
        onScroll={measure}
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || e.button !== 0 || !track.current) return;
          drag.current = { down: true, x: e.clientX, left: track.current.scrollLeft, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.down || !track.current) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 5) { d.moved = true; setDragging(true); }
          if (d.moved) track.current.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => { drag.current.down = false; setDragging(false); }}
        onPointerLeave={() => { drag.current.down = false; setDragging(false); }}
        onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } }}
        className={cn("no-scrollbar relative -mx-5 flex gap-3 overflow-x-auto px-5 sm:-mx-8 sm:gap-6 sm:px-8", dragging ? "cursor-grabbing select-none" : "snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto md:cursor-grab")}
        style={{ scrollPaddingInline: "1.25rem" }}
      >
        {Children.toArray(children).map((c, i) => (
          <li key={i} className={cn("shrink-0 snap-start", itemClassName)}>{c}</li>
        ))}
      </ul>
      <div className="mt-8 flex items-center gap-6">
        <div aria-hidden className="h-px flex-1 bg-ink/15">
          <div className="h-px origin-left bg-ink transition-transform duration-500" style={{ transform: `scaleX(${state.progress})` }} />
        </div>
        <div className="flex gap-2">
          <button type="button" className={btn} aria-label={`Previous, ${label}`} disabled={!state.prev} onClick={() => by(-1)}><ChevronLeft className="size-5" strokeWidth={1.4} /></button>
          <button type="button" className={btn} aria-label={`Next, ${label}`} disabled={!state.next} onClick={() => by(1)}><ChevronRight className="size-5" strokeWidth={1.4} /></button>
        </div>
      </div>
    </div>
  );
}
