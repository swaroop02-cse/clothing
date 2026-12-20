import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileBottomBar from "@/components/MobileBottomBar";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getServices } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Stitching, Maggam Work, Embroidery & Boutique Services",
  description:
    "All models of stitching available at Vaishakhi Boutique, Visakhapatnam: Designer Blouse Stitching, Maggam Work, Saree Pre-Pleating, Machine Embroidery, Bridal Tailoring & Dry Cleaning.",
};

export default function ServicesPage() {
  const services = getServices(false);
  const stitching = services.filter((s) => s.category === "stitching");
  const maggam = services.filter((s) => s.category === "maggam");
  const materials = services.filter((s) => s.category === "materials");

  const renderGroup = (
    id: string,
    eyebrow: string,
    title: string,
    items: typeof services
  ) => (
    <section id={id} className="space-y-6">
      <div className="border-b border-[#EAE1D7] pb-4">
        <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
          {eyebrow}
        </p>
        <h2 className="font-serif text-3xl text-[#1A1A1A] mt-1">{title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((srv) => (
          <div
            key={srv.id}
            className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 flex flex-col justify-between hover:border-[#C8A96B] transition-colors"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-serif text-xl text-[#1A1A1A]">{srv.title}</h3>
                {srv.badge && (
                  <span className="shrink-0 text-[10px] tracking-[0.16em] uppercase px-2 py-0.5 bg-[#F5EFE7] text-[#B76E79] border border-[#EAE1D7]">
                    {srv.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#77716D] leading-relaxed mt-2.5">
                {srv.description}
              </p>
            </div>
            <div className="pt-4 mt-5 border-t border-[#F5EFE7] flex items-center justify-between">
              <a
                href={buildWhatsAppUrl(
                  `Hello Vaishakhi Boutique! I would like to enquire about "${srv.title}".`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A1A1A] hover:text-[#B76E79]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                WhatsApp Enquiry
              </a>
              <Link
                href={`/book?service=${encodeURIComponent(srv.title)}`}
                className="text-xs tracking-[0.14em] uppercase text-[#C8A96B] hover:text-[#1A1A1A] font-medium"
              >
                Book Slot
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#1A1A1A]">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#F5EFE7] border-b border-[#EAE1D7] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
            <span className="inline-block bg-[#1A1A1A] text-[#C8A96B] px-4 py-1.5 text-[11px] tracking-[0.22em] uppercase mb-4">
              {BRAND.announcement}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A]">
              Bespoke Stitching &amp; Craftsmanship
            </h1>
            <p className="text-sm sm:text-base text-[#77716D] mt-4 leading-relaxed">
              From bridal maggam work and designer blouse stitching to saree pre-pleating,
              machine embroidery, and garment dry cleaning in Akkayyapalem, Visakhapatnam.
            </p>
            <div className="mt-6">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-6 py-3 text-xs tracking-[0.16em] uppercase font-medium transition-colors"
              >
                <Calendar className="h-4 w-4 text-[#C8A96B]" />
                Book Measurement &amp; Design Consultation
              </Link>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
          {renderGroup("stitching", "Custom Tailoring", "Stitching & Custom Designing", stitching)}
          {renderGroup("maggam", "Embroidery Atelier", "Maggam Work & Machine Embroidery", maggam)}
          {renderGroup("materials", "Materials & Care", "Materials, Accessories & Dry Cleaning", materials)}
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </div>
  );
}
