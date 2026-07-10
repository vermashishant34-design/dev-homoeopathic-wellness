import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919838722334?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20a%20medicine."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="hidden lg:inline-flex fixed bottom-6 right-6 z-50 items-center gap-2 rounded-full bg-[var(--whatsapp)] text-white px-5 py-3.5 shadow-[0_12px_40px_rgba(37,211,102,0.45)] hover:scale-105 transition-transform"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="text-sm font-bold">WhatsApp</span>
    </a>
  );
}
