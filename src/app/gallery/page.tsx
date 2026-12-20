import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileBottomBar from "@/components/MobileBottomBar";
import GallerySection from "@/components/GallerySection";
import { getGalleryItems } from "@/lib/db";
import { getGooglePlacesData } from "@/lib/google-places";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Fashion Gallery — Half Sarees, Blouses, Maggam Work & Bridal Wear",
  description:
    "Browse the Vaishakhi Boutique fashion lookbook in Visakhapatnam: Half Sarees, Designer Sarees, Model Blouses, Bridal Wear, Maggam Work, Machine Embroidery & Birthday Frocks.",
};

export default async function GalleryPage() {
  const items = getGalleryItems(false);
  const googleStatus = await getGooglePlacesData(false);
  const googlePhotos = googleStatus.cache?.photos || [];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#1A1A1A]">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#F5EFE7] border-b border-[#EAE1D7] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
              Editorial &amp; Boutique Lookbook
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A] mt-3">
              Fashion Gallery
            </h1>
            <p className="text-sm sm:text-base text-[#77716D] mt-4">
              Explore our curated categories. Every item clearly indicates whether it is an editorial showcase or a boutique-uploaded creation.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <GallerySection items={items} googlePhotos={googlePhotos} />
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </div>
  );
}
