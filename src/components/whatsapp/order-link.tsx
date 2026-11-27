import { buttonClass, type Variant } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { enquiryUrl } from "@/lib/whatsapp";

type Common = { variant?: Variant; className?: string; children?: React.ReactNode };

/** Plain "message us" link. Orders go through checkout so delivery details are always collected. */
export function WhatsAppChatLink({ variant = "solid", className, children = "Chat on WhatsApp" }: Common) {
  return (
    <a href={enquiryUrl()} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, className)}>
      <WhatsAppIcon className="size-[1.15rem] shrink-0" />
      {children}
    </a>
  );
}
