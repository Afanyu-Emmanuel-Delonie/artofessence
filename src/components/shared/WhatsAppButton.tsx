import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/250790020222"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-black text-ivory shadow-lg hover:scale-105 transition-transform duration-300"
    >
      <MessageCircle size={24} strokeWidth={1.5} fill="currentColor" />
    </a>
  );
}
