import type { Metadata } from "next";
import { MapPin, Phone, Clock, MessageCircle, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileBottomBar from "@/components/MobileBottomBar";
import AppointmentForm from "@/components/AppointmentForm";
import ContactForm from "@/components/ContactForm";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getBusinessSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us — Akkayyapalem, Visakhapatnam",
  description:
    "Contact Vaishakhi Boutique in Akkayyapalem, Visakhapatnam. Call +91 88860 78899, chat on WhatsApp, get Google Maps directions, or book an appointment online.",
};

export default function ContactPage() {
  const settings = getBusinessSettings();

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#1A1A1A]">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#F5EFE7] border-b border-[#EAE1D7] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center max-w-2xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
              Get In Touch
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A] mt-3">
              Contact Vaishakhi Boutique
            </h1>
            <p className="text-sm sm:text-base text-[#77716D] mt-3">
              Visit our boutique in Akkayyapalem, Visakhapatnam, send an enquiry, or request a styling appointment.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-8">
              <ContactForm />
              <AppointmentForm />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F5EFE7] border border-[#EAE1D7] p-6 sm:p-8 space-y-5">
                <h2 className="font-serif text-2xl text-[#1A1A1A]">
                  {settings.business_name}
                </h2>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-[#B76E79] shrink-0 mt-1" />
                    <div>
                      <p className="font-medium">Address</p>
                      <p className="text-xs text-[#77716D] mt-0.5">{settings.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-[#B76E79] shrink-0 mt-1" />
                    <div>
                      <p className="font-medium">Phone &amp; WhatsApp</p>
                      <a href={BRAND.phoneHref} className="text-xs text-[#77716D] hover:text-[#1A1A1A]">
                        {settings.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-[#B76E79] shrink-0 mt-1" />
                    <div>
                      <p className="font-medium">Business Hours</p>
                      <p className="text-xs text-[#77716D] mt-0.5">{settings.working_hours}</p>
                      <p className="text-[11px] text-[#77716D]/80 mt-0.5">{settings.closing_note}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center justify-center gap-1.5 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] py-2.5 px-3 text-xs tracking-[0.14em] uppercase font-medium"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call Now
                  </a>
                  <a
                    href={buildWhatsAppUrl("Hello Vaishakhi Boutique, I have an enquiry.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border border-[#1A1A1A] bg-[#FFFDF9] text-[#1A1A1A] hover:bg-[#EAE1D7] py-2.5 px-3 text-xs tracking-[0.14em] uppercase font-medium"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="bg-[#FFFDF9] border border-[#EAE1D7] overflow-hidden">
                <div className="aspect-[4/3] w-full bg-[#F5EFE7]">
                  <iframe
                    title="Vaishakhi Boutique Akkayyapalem Visakhapatnam Map"
                    src={BRAND.mapsEmbedUrl}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="p-4 flex items-center justify-between border-t border-[#EAE1D7]">
                  <a
                    href={BRAND.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase font-medium text-[#1A1A1A] hover:text-[#B76E79]"
                  >
                    Get Directions
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A96B]" />
                  </a>
                  <a
                    href={BRAND.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#77716D] hover:text-[#1A1A1A]"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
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
