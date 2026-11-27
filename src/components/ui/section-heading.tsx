import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow, title, text, align = "left", className, children,
}: {
  eyebrow?: string; title: React.ReactNode; text?: string; align?: "left" | "center"; className?: string; children?: React.ReactNode;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Reveal y={10}><p className="eyebrow">{eyebrow}</p></Reveal>}
      <Reveal delay={0.05}><h2 className="h-section mt-4 text-balance text-ink">{title}</h2></Reveal>
      {text && <Reveal delay={0.12}><p className="mt-4 text-pretty sm:mt-5 text-base leading-relaxed text-mute sm:text-lg">{text}</p></Reveal>}
      {children}
    </div>
  );
}
