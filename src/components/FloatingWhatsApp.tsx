"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";

export default function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    "Hello Vaishakhi Boutique! I would like to enquire about custom stitching / designer collections."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Vaishakhi Boutique"
      className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-[#1A1A1A] hover:bg-[#B76E79] text-[#FFFDF9] pl-4 pr-5 py-3 rounded-full shadow-lg border border-[#C8A96B]/40 transition-all duration-300 group"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="text-xs tracking-[0.12em] uppercase font-medium">
        Chat on WhatsApp
      </span>
    </a>
  );
}
