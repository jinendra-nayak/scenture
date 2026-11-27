import { Flame, Flower2, Leaf, Palette } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/* Each step restates SCENTURE.docx; no process detail is added beyond it. */
const steps = [
  { icon: Leaf, title: "Natural wax", text: "Every candle starts with natural wax." },
  { icon: Flower2, title: "Chosen fragrance", text: "Fragrances are thoughtfully selected to soothe and lift a room." },
  { icon: Flame, title: "Hand-poured", text: "Each piece is poured by hand for a clean, long-lasting burn." },
  { icon: Palette, title: "Made personal", text: "Fragrance, colour and design options are offered on request." },
];

export function HowWeMake() {
  return (
    <section aria-labelledby="make-title" className="on-dark section-y bg-accent text-ivory">
      <div className="shell">
        <SectionHeading align="center" className="[&_.eyebrow]:!text-leaf [&_h2]:text-ivory" eyebrow="How we make" title={<span id="make-title">Made slowly, by hand.</span>} />
        <ol className="mt-8 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-5 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.1} className="h-full">
                <div className="group h-full rounded-card border border-ivory/15 bg-ivory/5 px-3 py-5 text-center sm:p-7 transition duration-500 hover:border-leaf/60 hover:bg-ivory/10">
                  <span className="mx-auto flex size-12 items-center sm:size-16 justify-center rounded-full bg-leaf/15 text-leaf transition-transform duration-500 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110">
                    <Icon aria-hidden className="size-5 sm:size-7" strokeWidth={1.3} />
                  </span>
                  <p aria-hidden className="mt-3 text-xs tracking-[0.26em] text-ivory/80">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="h-card mt-2 text-lg sm:text-2xl">{title}</h3>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed sm:mt-3 sm:text-sm text-ivory/90">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
