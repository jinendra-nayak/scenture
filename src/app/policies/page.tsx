import type { Metadata } from "next";
import { WhatsAppChatLink } from "@/components/whatsapp/order-link";

export const metadata: Metadata = { title: "Return, Exchange & Refund Policy", description: "Scenture's return, exchange and refund policy." };

/** Text follows SCENTURE.docx. The document points to an email address that was left blank, so contact is via WhatsApp. */
export default function PoliciesPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-10 sm:px-8 sm:pt-16">
      <p className="eyebrow">Policies</p>
      <h1 className="h-section mt-4 text-ink">Return, Exchange &amp; Refund Policy</h1>
      <div className="mt-8 space-y-6 text-base leading-relaxed sm:text-lg text-mute">
        <p>At Scenture, every candle is carefully handcrafted and packed with utmost care. As most of our products are made-to-order and customized, we do not offer returns or exchanges on delivered items.</p>
        <p>In case you receive a damaged, defective, or incorrect product, we will be happy to assist you with a refund (as applicable). To process your request, an unboxing video is mandatory and must clearly show the issue. Requests must be raised within 24 hours of delivery, along with proper evidence. Refunds or replacements may not be processed if the damage is not clearly visible in the video or if valid proof is not provided.</p>
        <p>Please note that during festive seasons or high-demand periods, there may be unexpected courier delays. As these are beyond our control, Scenture will not be responsible for transit delays, and no refunds will be issued for delayed delivery.</p>
        <p>For any concerns, feel free to contact us and our team will be happy to assist you.</p>
      </div>
      <WhatsAppChatLink className="mt-10">Contact us on WhatsApp</WhatsAppChatLink>
    </div>
  );
}
