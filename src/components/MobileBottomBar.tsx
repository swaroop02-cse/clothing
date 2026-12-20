"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, Calendar } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";

export default function MobileBottomBar() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Vaishakhi Boutique, I would like to enquire about your designer collections and custom stitching services."
  );

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#FFFDF9]/95 backdrop-blur-md border-t border-[#EAE1D7] shadow-[0_-4px_16px_rgba(26,26,26,0.06)]"
      role="navigation"
      aria-label="Quick Mobile Actions"
    >
      <div className="grid grid-cols-3 divide-x divide-[#EAE1D7] h-14">
        <a
          href={BRAND.phoneHref}
          className="flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[#1A1A1A] active:bg-[#F5EFE7]"
        >
          <Phone className="h-3.5 w-3.5 text-[#C8A96B]" />
          <span>Call</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[#1A1A1A] active:bg-[#F5EFE7]"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/book"
          className="flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase bg-[#1A1A1A] text-[#FFFDF9] active:bg-[#B76E79]"
        >
          <Calendar className="h-3.5 w-3.5 text-[#C8A96B]" />
          <span>Book Now</span>
        </Link>
      </div>
    </div>
  );
}
