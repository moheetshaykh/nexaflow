import { MessageCircle } from "lucide-react";
import { WHATSAPP_DIRECT_URL } from "@/lib/data";

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_DIRECT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NexaFlow AI on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-emerald-400 text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_10px_34px_rgba(16,185,129,0.5)] transition-all duration-200 hover:scale-105 hover:bg-emerald-300 hover:shadow-[0_12px_40px_rgba(16,185,129,0.7)] active:scale-95 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
