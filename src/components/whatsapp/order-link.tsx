import { buttonClass, type Variant } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { enquiryUrl, orderUrl, type OrderItem } from "@/lib/whatsapp";

type Common = { variant?: Variant; className?: string; children?: React.ReactNode; onClick?: () => void };

/** Opens WhatsApp with the order message pre-filled. Same function everywhere: cards, product page, bag. */
export function WhatsAppOrderLink({ items, variant = "sage", className, children = "Order on WhatsApp", onClick }: Common & { items: OrderItem[] }) {
  return (
    <a href={orderUrl(items)} target="_blank" rel="noopener noreferrer" onClick={onClick} className={buttonClass(variant, className)}>
      <WhatsAppIcon className="size-[1.15rem] shrink-0" />
      {children}
    </a>
  );
}

/** Plain "message us" link (no order attached). */
export function WhatsAppChatLink({ variant = "sage", className, children = "Chat on WhatsApp" }: Common) {
  return (
    <a href={enquiryUrl()} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, className)}>
      <WhatsAppIcon className="size-[1.15rem] shrink-0" />
      {children}
    </a>
  );
}
