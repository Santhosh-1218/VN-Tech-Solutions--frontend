import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";

export function FloatingActions() {
  return (
    <div className="fixed bottom-3 right-3 z-30 flex flex-col gap-2 sm:bottom-4 sm:right-4 sm:gap-2.5 print:hidden">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with VN Tech Solutions"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-emerald-600 px-3.5 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-emerald-500 sm:h-12 sm:px-4 sm:text-sm"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
      <a
        href={`tel:+91${BUSINESS.primaryPhone}`}
        aria-label={`Call ${BUSINESS.primaryPhone}`}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#FFC738] px-3.5 text-xs font-bold text-[#081A34] shadow-lg transition-transform hover:scale-105 hover:bg-[#E0A81E] sm:h-12 sm:px-4 sm:text-sm"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">Call Now</span>
      </a>
    </div>
  );
}
