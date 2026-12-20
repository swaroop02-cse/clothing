import type { Metadata } from "next";
import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileBottomBar from "@/components/MobileBottomBar";
import AppointmentForm from "@/components/AppointmentForm";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book Appointment — Custom Stitching & Bridal Consultation",
  description:
    "Book your personal styling, measurement, or bridal maggam work appointment at Vaishakhi Boutique, Akkayyapalem, Visakhapatnam.",
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#1A1A1A]">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#F5EFE7] border-b border-[#EAE1D7] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center max-w-2xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
              Personal Attention
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A] mt-3">
              Book Your Appointment
            </h1>
            <p className="text-sm sm:text-base text-[#77716D] mt-3">
              Request a dedicated consultation for custom stitching, bridal maggam work, or collection viewing in Akkayyapalem, Visakhapatnam.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <AppointmentForm defaultService={params.service} />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F5EFE7] border border-[#EAE1D7] p-6 sm:p-8 space-y-5">
                <h2 className="font-serif text-2xl text-[#1A1A1A]">
                  Visit Our Boutique
                </h2>
                <div className="space-y-4 text-sm">
                  <p className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-[#B76E79] shrink-0 mt-1" />
                    <span className="text-[#77716D]">{BRAND.address}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#B76E79] shrink-0" />
                    <a href={BRAND.phoneHref} className="text-[#1A1A1A] hover:text-[#B76E79]">
                      {BRAND.phoneDisplay}
                    </a>
                  </p>
                  <p className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-[#B76E79] shrink-0 mt-1" />
                    <span className="text-[#77716D]">
                      {BRAND.workingHours}
                      <span className="block text-xs mt-1">{BRAND.closingNote}</span>
                    </span>
                  </p>
                </div>
                <a
                  href={BRAND.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase font-medium text-[#1A1A1A] hover:text-[#B76E79]"
                >
                  Get Google Maps Directions
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A96B]" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </div>
  );
}
