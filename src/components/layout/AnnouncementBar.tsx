import { Truck } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 w-full h-8 bg-black text-white/70 text-center flex items-center justify-center gap-3">
      <Truck size={13} strokeWidth={1.5} className="scale-x-[-1] opacity-80" />
      <span className="font-sans text-[8px] uppercase tracking-[0.25em]">Free delivery across Rwanda</span>
    </div>
  );
}
