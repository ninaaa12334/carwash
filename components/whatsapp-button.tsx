import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "36701234567";

  return (
    <a
      aria-label="Contact on WhatsApp"
      href={`https://wa.me/${number}`}
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-night shadow-2xl hover:-translate-y-1"
    >
      <MessageCircle size={24} />
    </a>
  );
}
