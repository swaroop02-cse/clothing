import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileBottomBar from "@/components/MobileBottomBar";
import CollectionGrid from "@/components/CollectionGrid";
import { buildWhatsAppUrl } from "@/lib/constants";
import { getCollections, getGalleryItems } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Designer Collections — Half Sarees, Sarees, Model Blouses & Dresses",
  description:
    "Explore Vaishakhi Boutique's designer collections in Akkayyapalem, Visakhapatnam: Half Sarees, Designer Sarees, Model Blouses, Birthday Frocks, Designer Dresses, Jewellery & Accessories.",
};

export default function CollectionsPage() {
  const collections = getCollections();
  const galleryItems = getGalleryItems(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#1A1A1A]">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#F5EFE7] border-b border-[#EAE1D7] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
            <p className="text-xs tracking-[0.26em] uppercase text-[#C8A96B] font-medium">
              Vaishakhi Boutique • Visakhapatnam
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A] mt-3">
              Designer Collections
            </h1>
            <p className="text-sm sm:text-base text-[#77716D] mt-4 leading-relaxed">
              Curated traditional and contemporary Indian fashion crafted with personal attention,
              rich fabrics, and bespoke tailoring in Akkayyapalem, Vizag.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-6 py-3 text-xs tracking-[0.16em] uppercase font-medium transition-colors"
              >
                <Calendar className="h-4 w-4 text-[#C8A96B]" />
                Book Styling Visit
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hello Vaishakhi Boutique! I would like to enquire about your designer collections."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#1A1A1A] bg-[#FFFDF9] text-[#1A1A1A] hover:bg-[#EAE1D7] px-6 py-3 text-xs tracking-[0.16em] uppercase font-medium transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <CollectionGrid collections={collections} galleryItems={galleryItems} />
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </div>
  );
}
