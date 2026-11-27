import { cn } from "@/lib/utils";

/** Seamless CSS marquee. The second copy is hidden from assistive tech; motion stops for reduced-motion users. */
export function Marquee({
  items, className, speed = 40,
}: { items: React.ReactNode[]; className?: string; speed?: number }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((it, i) => (
        <li key={i} className="flex items-center whitespace-nowrap">
          {it}
          <span aria-hidden className="mx-8 text-leaf">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("overflow-hidden", className)}>
      <div className="marquee-track flex w-max" style={{ animation: `marquee ${speed}s linear infinite` }}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
