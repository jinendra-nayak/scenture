import { Marquee } from "@/components/ui/marquee";

/** Only statements taken from SCENTURE.docx and the ordering method. No offers or shipping claims. */
export function AnnouncementBar() {
  const items = [
    "Handcrafted, hand-poured scented candles",
    "Check out online, confirm on WhatsApp",
    "Customization · Gifting · Hamper options available",
  ];
  return (
    <div className="on-dark bg-accent py-2 text-[0.6875rem] uppercase tracking-[0.14em] sm:py-2.5 sm:tracking-[0.22em] text-ivory ">
      <Marquee items={items} speed={45} />
    </div>
  );
}
