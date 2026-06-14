"use client";
import { WHATSAPP_URL } from "@/lib/config";

export function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-5 py-4 md:px-10">
      <span className="font-display text-lg font-bold text-ink bg-bone/60 backdrop-blur-sm px-3 py-1 rounded-sm">
        נגריית הדרום
      </span>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full bg-ink/90 px-5 py-2 font-body text-sm font-semibold text-bone transition-colors duration-300 hover:bg-brass"
      >
        לקבלת הצעת מחיר
      </a>
    </header>
  );
}
