import React from "react";
import Link from "next/link";
import { MapPin, Phone, Clock, MessageCircle, ArrowUpRight, Lock } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Vaishakhi Boutique, I would like to know more about your collections and boutique timings."
  );

  return (
    <footer className="bg-[#1A1A1A] text-[#FFFDF9] border-t border-[#C8A96B]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div>
              <p className="font-serif text-2xl tracking-[0.14em] text-[#FFFDF9]">
                VAISHAKHI
              </p>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#C8A96B] mt-1">
                Boutique • Visakhapatnam
              </p>
            </div>
            <p className="font-display italic text-lg text-[#EAE1D7]">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
            <p className="text-xs text-[#EAE1D7]/75 leading-relaxed">
              {BRAND.brandPromise} Bespoke designer wear, bridal maggam handwork,
              and personalized stitching in Akkayyapalem, Vizag.
            </p>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="text-xs tracking-[0.22em] uppercase text-[#C8A96B] font-medium mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAE1D7]/85">
              <li>
                <Link href="/#about" className="hover:text-[#C8A96B] transition-colors">
                  About the Boutique
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-[#C8A96B] transition-colors">
                  Designer Collections
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#C8A96B] transition-colors">
                  Stitching &amp; Maggam Services
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#C8A96B] transition-colors">
                  Fashion Gallery
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-[#C8A96B] transition-colors">
                  Book an Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Specialties */}
          <div>
            <h3 className="text-xs tracking-[0.22em] uppercase text-[#C8A96B] font-medium mb-4">
              Craftsmanship
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAE1D7]/85">
              <li>Half Sarees &amp; Designer Sarees</li>
              <li>Model &amp; Bridal Blouses</li>
              <li>Traditional &amp; Designer Maggam Work</li>
              <li>Machine Embroidery &amp; Pre-Pleating</li>
              <li>Birthday Frocks &amp; Custom Dresses</li>
              <li>Dry Cleaning Services</li>
            </ul>
          </div>

          {/* Visit & Contact */}
          <div className="space-y-4">
            <h3 className="text-xs tracking-[0.22em] uppercase text-[#C8A96B] font-medium">
              Visit the Boutique
            </h3>
            <div className="space-y-3 text-sm text-[#EAE1D7]/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C8A96B] shrink-0 mt-0.5" />
                <span>{BRAND.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#C8A96B] shrink-0" />
                <a href={BRAND.phoneHref} className="hover:text-[#C8A96B] transition-colors">
                  {BRAND.phoneDisplay}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#C8A96B] shrink-0 mt-0.5" />
                <span>
                  {BRAND.workingHours}
                  <span className="block text-[11px] text-[#EAE1D7]/60 mt-0.5">
                    {BRAND.closingNote}
                  </span>
                </span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#25D366]/15 border border-[#25D366]/40 text-[#FFFDF9] hover:bg-[#25D366]/25 px-3 py-1.5 text-xs transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                WhatsApp
              </a>
              <a
                href={BRAND.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#C8A96B]/40 text-[#FFFDF9] hover:border-[#C8A96B] px-3 py-1.5 text-xs transition-colors"
              >
                Directions
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A96B]" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#EAE1D7]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAE1D7]/60">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.name}, Visakhapatnam.{" "}
            <span className="text-[#C8A96B]">{BRAND.finalMessage}</span>
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 hover:text-[#C8A96B] transition-colors"
          >
            <Lock className="h-3 w-3" />
            Boutique Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
