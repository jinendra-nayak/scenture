import { Marquee } from "@/components/ui/marquee";

/** Only statements taken from SCENTURE.docx and the ordering method. No offers or shipping claims. */
export function AnnouncementBar() {
  const items = [
    "Handcrafted, hand-poured scented candles",
    "Check out online, confirm on WhatsApp",
    "Customization · Gifting · Hamper options available",
  ];
  return (
    <div className="bg-sage-deep py-2.5 text-[0.75rem] uppercase tracking-[0.22em] text-ivory sm:text-[0.75rem]">
      <Marquee items={items} speed={45} />
    </div>
  );
}
