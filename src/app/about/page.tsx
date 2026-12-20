import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, ArrowRight, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileBottomBar from "@/components/MobileBottomBar";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getBusinessSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us — Crafting Fashion with Personal Attention",
  description:
    "Learn about Vaishakhi Boutique in Akkayyapalem, Visakhapatnam — personalized outfit designs, custom fitting, traditional & modern fashion, and bespoke stitching craftsmanship.",
};

export default function AboutPage() {
  const settings = getBusinessSettings();

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#1A1A1A]">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#F5EFE7] border-b border-[#EAE1D7] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
              About {settings.business_name}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A] mt-3">
              {BRAND.aboutHeading}
            </h1>
            <p className="font-display italic text-xl text-[#B76E79] mt-3">
              &ldquo;{settings.tagline}&rdquo;
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#EAE1D7] bg-[#F5EFE7]">
                <img
                  src="/images/about-atelier.jpg"
                  alt="Vaishakhi Boutique Atelier in Akkayyapalem, Visakhapatnam"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-serif text-3xl text-[#1A1A1A]">
                Our Design &amp; Craftsmanship Philosophy
              </h2>
              <p className="text-sm sm:text-base text-[#77716D] leading-relaxed">
                Located in Akkayyapalem, Visakhapatnam, Vaishakhi Boutique is a women&apos;s
                fashion studio dedicated to personalized outfit design, custom fitting, and
                thoughtful craftsmanship. Whether you are preparing for a wedding, a festive
                celebration, a birthday, or an everyday wardrobe refresh, every garment is
                tailored with individual attention.
              </p>
              <p className="text-sm sm:text-base text-[#77716D] leading-relaxed">
                From traditional South Indian half sarees and bridal maggam work blouses to
                contemporary designer dresses and saree pre-pleating, we bring together
                timeless heritage aesthetics and modern silhouettes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    title: "Personalized Outfit Designs",
                    text: "One-on-one consultations to match your occasion, fabric, and silhouette.",
                  },
                  {
                    title: "Precision Custom Fitting",
                    text: "Careful measurements and clean internal finishing for effortless comfort.",
                  },
                  {
                    title: "Traditional & Modern",
                    text: "Bridal maggam work, zari blouses, half sarees, and contemporary dresses.",
                  },
                  {
                    title: "All Models of Stitching",
                    text: "Bring your inspiration photo or sketch — our tailors craft it to fit you.",
                  },
                ].map((item) => (
                  <div key={item.title} className="border-l-2 border-[#C8A96B] pl-4 py-1">
                    <h3 className="font-serif text-base text-[#1A1A1A]">{item.title}</h3>
                    <p className="text-xs text-[#77716D] mt-1 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-6 py-3 text-xs tracking-[0.16em] uppercase font-medium transition-colors"
                >
                  <Calendar className="h-4 w-4 text-[#C8A96B]" />
                  Book Appointment
                </Link>
                <Link
                  href="/collections"
                  className="inline-flex items-center gap-2 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#F5EFE7] px-6 py-3 text-xs tracking-[0.16em] uppercase font-medium transition-colors"
                >
                  Explore Collections
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 bg-[#F5EFE7] border-t border-[#EAE1D7]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 space-y-2">
              <MapPin className="h-5 w-5 text-[#B76E79]" />
              <h3 className="font-serif text-lg">Location</h3>
              <p className="text-xs text-[#77716D] leading-relaxed">{settings.address}</p>
            </div>
            <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 space-y-2">
              <Clock className="h-5 w-5 text-[#B76E79]" />
              <h3 className="font-serif text-lg">Working Hours</h3>
              <p className="text-xs text-[#77716D]">{settings.working_hours}</p>
              <p className="text-[11px] text-[#77716D]/80">{settings.closing_note}</p>
            </div>
            <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 space-y-2">
              <Phone className="h-5 w-5 text-[#B76E79]" />
              <h3 className="font-serif text-lg">Connect</h3>
              <a href={BRAND.phoneHref} className="block text-xs text-[#1A1A1A] hover:text-[#B76E79]">
                {settings.phone}
              </a>
              <a
                href={buildWhatsAppUrl("Hello Vaishakhi Boutique!")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#1A1A1A] hover:text-[#B76E79] pt-1"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                Chat on WhatsApp
              </a>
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
