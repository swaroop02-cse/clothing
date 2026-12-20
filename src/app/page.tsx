import React from "react";
import Link from "next/link";
import {
  Calendar,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Scissors,
  HeartHandshake,
  Ruler,
  Palette,
  ShieldCheck,
  Headphones,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileBottomBar from "@/components/MobileBottomBar";
import CollectionGrid from "@/components/CollectionGrid";
import GallerySection from "@/components/GallerySection";
import CustomerReviewsSection from "@/components/CustomerReviewsSection";
import AppointmentForm from "@/components/AppointmentForm";
import ContactForm from "@/components/ContactForm";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import {
  getBusinessSettings,
  getCollections,
  getGalleryItems,
  getServices,
  getTestimonials,
} from "@/lib/db";
import { getGooglePlacesData } from "@/lib/google-places";

export const dynamic = "force-dynamic";

const WHY_CHOOSE_US = [
  {
    icon: HeartHandshake,
    title: "Personalized Customer Attention",
    desc: "One-on-one consultations to understand your occasion, fabric, and personal comfort.",
  },
  {
    icon: Ruler,
    title: "Customized Perfect Fitting",
    desc: "Precision measurements and thoughtful tailoring for an effortless, flattering silhouette.",
  },
  {
    icon: Palette,
    title: "Creative Designer Collections",
    desc: "Curated sarees, half sarees, and bespoke outfits crafted with contemporary aesthetic sensibility.",
  },
  {
    icon: Sparkles,
    title: "Traditional & Modern Designs",
    desc: "Seamless harmony between timeless South Indian heritage weaves and modern silhouettes.",
  },
  {
    icon: Scissors,
    title: "Quality Stitching",
    desc: "Clean internal seams, durable linings, and refined finishing across every garment.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Customer Commitments",
    desc: "Transparent timelines and dependable delivery schedules for weddings and celebrations.",
  },
  {
    icon: Headphones,
    title: "Friendly Customer Support",
    desc: "Warm, approachable boutique guidance from fabric selection to final trial fitting.",
  },
  {
    icon: MessageCircle,
    title: "Convenient Enquiry Options",
    desc: "Reach us effortlessly via WhatsApp, phone call, online booking, or a visit in Akkayyapalem.",
  },
];

export default async function HomePage() {
  const collections = getCollections();
  const services = getServices(false);
  const gallery = getGalleryItems(false);
  const testimonials = getTestimonials(true);
  const settings = getBusinessSettings();
  const googleStatus = await getGooglePlacesData(false);
  const googlePhotos = googleStatus.cache?.photos || [];

  const stitchingServices = services.filter((s) => s.category === "stitching");
  const maggamServices = services.filter((s) => s.category === "maggam");
  const materialServices = services.filter((s) => s.category === "materials");

  const heroWaUrl = buildWhatsAppUrl(
    "Hello Vaishakhi Boutique! I would like to explore your designer collections and custom stitching services."
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#1A1A1A]">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section
          id="home"
          className="relative bg-gradient-to-b from-[#F5EFE7] via-[#FFFDF9] to-[#FFFDF9] border-b border-[#EAE1D7]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 border border-[#C8A96B]/50 bg-[#FFFDF9] px-3.5 py-1.5 text-[11px] tracking-[0.22em] uppercase text-[#77716D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B76E79]" />
                  Akkayyapalem, Visakhapatnam
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] leading-[1.12] tracking-tight">
                  {BRAND.heroHeadline}
                </h1>

                <p className="font-display italic text-xl sm:text-2xl text-[#B76E79]">
                  &ldquo;{settings.tagline}&rdquo;
                </p>

                <p className="text-base sm:text-lg text-[#77716D] leading-relaxed max-w-2xl">
                  {BRAND.heroDescription}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-2 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] transition-colors px-6 py-3.5 text-xs tracking-[0.16em] uppercase font-medium"
                  >
                    <Calendar className="h-4 w-4 text-[#C8A96B]" />
                    Book Your Appointment
                  </Link>

                  <Link
                    href="/collections"
                    className="inline-flex items-center gap-2 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#F5EFE7] transition-colors px-6 py-3.5 text-xs tracking-[0.16em] uppercase font-medium"
                  >
                    Explore Our Collections
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <a
                    href={heroWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#EAE1D7] bg-[#FFFDF9] text-[#1A1A1A] hover:border-[#C8A96B] transition-colors px-5 py-3.5 text-xs tracking-[0.14em] uppercase font-medium"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    Chat on WhatsApp
                  </a>
                </div>

                <div className="pt-4 border-t border-[#EAE1D7] flex flex-wrap items-center gap-6 text-xs text-[#77716D]">
                  <span>
                    <strong className="text-[#1A1A1A] font-medium">Promise:</strong>{" "}
                    {settings.brand_promise}
                  </span>
                  <span>
                    <strong className="text-[#1A1A1A] font-medium">Hours:</strong>{" "}
                    {settings.working_hours}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="absolute -inset-3 border border-[#C8A96B]/40 pointer-events-none hidden sm:block" />
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE1D7] shadow-xl">
                    <img
                      src="/images/col-half-saree.jpg"
                      alt="Vaishakhi Boutique — Luxury South Indian Silk Half Saree & Custom Blouse in Visakhapatnam"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 bg-[#FFFDF9] border border-[#EAE1D7] px-5 py-3.5 shadow-md">
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A96B] font-medium">
                      Bespoke Atelier
                    </p>
                    <p className="font-serif text-base text-[#1A1A1A] mt-0.5">
                      {settings.announcement}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT SECTION */}
        <section id="about" className="py-16 sm:py-24 bg-[#FFFDF9]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden border border-[#EAE1D7] bg-[#F5EFE7]">
                  <img
                    src="/images/about-atelier.jpg"
                    alt="Vaishakhi Boutique Atelier in Akkayyapalem, Visakhapatnam"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
                    About Vaishakhi Boutique
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] mt-2 leading-snug">
                    {BRAND.aboutHeading}
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#77716D] leading-relaxed">
                  At Vaishakhi Boutique in Akkayyapalem, Visakhapatnam, every garment begins with
                  a thoughtful conversation. We combine personalized outfit designs and custom
                  fitting with meticulous attention to stitching details, so every saree, blouse,
                  and dress feels effortlessly yours.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {[
                    {
                      title: "Personalized Outfit Designs",
                      text: "Tailored silhouettes, necklines, and accents designed around your personal style.",
                    },
                    {
                      title: "Custom Fitting & Detail",
                      text: "Careful measurements, neat internal finishing, and comfortable all-day wear.",
                    },
                    {
                      title: "Traditional & Modern Fashion",
                      text: "From classic bridal maggam blouses and half sarees to contemporary party dresses.",
                    },
                    {
                      title: "Special Occasion Fashion",
                      text: "Dedicated craftsmanship for weddings, engagements, birthdays, and festive celebrations.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="border-l-2 border-[#C8A96B] pl-4 py-1"
                    >
                      <h3 className="font-serif text-base text-[#1A1A1A]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#77716D] mt-1 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase font-medium text-[#1A1A1A] hover:text-[#B76E79] transition-colors"
                  >
                    Schedule a Personal Consultation
                    <ArrowRight className="h-4 w-4 text-[#C8A96B]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. FASHION COLLECTIONS */}
        <section id="collections" className="py-16 sm:py-24 bg-[#F5EFE7]/60 border-y border-[#EAE1D7]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
                  Curated Wardrobe
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] mt-2">
                  Signature Fashion Collections
                </h2>
                <p className="text-sm text-[#77716D] mt-2 leading-relaxed">
                  Explore our curated sarees, half sarees, model blouses, birthday frocks,
                  and bespoke designer dresses in Visakhapatnam.
                </p>
              </div>
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase font-medium text-[#1A1A1A] hover:text-[#B76E79] shrink-0"
              >
                View Dedicated Collections Page
                <ArrowRight className="h-4 w-4 text-[#C8A96B]" />
              </Link>
            </div>

            <CollectionGrid collections={collections} galleryItems={gallery} />
          </div>
        </section>

        {/* 4, 5, 6. STITCHING, MAGGAM & MATERIALS */}
        <section id="services" className="py-16 sm:py-24 bg-[#FFFDF9]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
            {/* Premium Announcement Banner */}
            <div className="bg-[#1A1A1A] text-[#FFFDF9] p-6 sm:p-8 border border-[#C8A96B]/40 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <p className="text-[11px] tracking-[0.28em] uppercase text-[#C8A96B]">
                  Bespoke Tailoring &amp; Craftsmanship
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl tracking-wide">
                  {settings.announcement}
                </h2>
                <p className="text-xs sm:text-sm text-[#EAE1D7]/80">
                  Bring your inspiration or consult our designers — every pattern, neckline, and silhouette is crafted to fit you.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Vaishakhi Boutique! I would like to enquire about custom stitching."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#C8A96B] text-[#1A1A1A] hover:bg-[#FFFDF9] transition-colors px-5 py-3 text-xs tracking-[0.16em] uppercase font-medium"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Design
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 border border-[#FFFDF9]/30 text-[#FFFDF9] hover:border-[#C8A96B] transition-colors px-5 py-3 text-xs tracking-[0.16em] uppercase font-medium"
                >
                  All Services
                </Link>
              </div>
            </div>

            {/* Stitching & Custom Designing */}
            <div>
              <div className="max-w-2xl mb-8">
                <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
                  Tailoring Excellence
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] mt-1">
                  Stitching &amp; Custom Designing
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {stitchingServices.map((srv) => (
                  <div
                    key={srv.id}
                    className="bg-[#FFFDF9] border border-[#EAE1D7] p-5 flex flex-col justify-between hover:border-[#C8A96B] transition-colors"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif text-lg text-[#1A1A1A]">
                          {srv.title}
                        </h4>
                        {srv.badge && (
                          <span className="shrink-0 text-[10px] tracking-[0.16em] uppercase px-2 py-0.5 bg-[#F5EFE7] text-[#B76E79] border border-[#EAE1D7]">
                            {srv.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#77716D] leading-relaxed mt-2">
                        {srv.description}
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-[#F5EFE7] flex items-center justify-between">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Vaishakhi Boutique! I would like to enquire about "${srv.title}".`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A1A1A] hover:text-[#B76E79] transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                        Enquire on WhatsApp
                      </a>
                      <Link
                        href={`/book?service=${encodeURIComponent(srv.title)}`}
                        className="text-[11px] tracking-[0.14em] uppercase text-[#C8A96B] hover:text-[#1A1A1A] font-medium"
                      >
                        Book
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Maggam & Embroidery */}
            <div className="bg-[#F5EFE7]/60 border border-[#EAE1D7] p-6 sm:p-10">
              <div className="max-w-2xl mb-8">
                <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
                  Artisanal Handwork &amp; Machine Precision
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] mt-1">
                  Maggam Work &amp; Embroidery
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {maggamServices.map((srv) => (
                  <div
                    key={srv.id}
                    className="bg-[#FFFDF9] border border-[#EAE1D7] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif text-lg text-[#1A1A1A]">
                          {srv.title}
                        </h4>
                        {srv.badge && (
                          <span className="shrink-0 text-[10px] tracking-[0.16em] uppercase px-2 py-0.5 bg-[#F5EFE7] text-[#C8A96B] border border-[#EAE1D7]">
                            {srv.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#77716D] leading-relaxed mt-2">
                        {srv.description}
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-[#F5EFE7]">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Vaishakhi Boutique! I would like to enquire about "${srv.title}".`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A1A1A] hover:text-[#B76E79]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                        Enquire Design &amp; Timeline
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Materials & Other Services */}
            <div>
              <div className="max-w-2xl mb-8">
                <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
                  Complete Boutique Care
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] mt-1">
                  Materials, Accessories &amp; Dry Cleaning
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {materialServices.map((srv) => (
                  <div
                    key={srv.id}
                    className="bg-[#FFFDF9] border border-[#EAE1D7] p-5 flex flex-col justify-between hover:border-[#C8A96B] transition-colors"
                  >
                    <div>
                      <h4 className="font-serif text-lg text-[#1A1A1A]">
                        {srv.title}
                      </h4>
                      <p className="text-xs text-[#77716D] leading-relaxed mt-2">
                        {srv.description}
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-[#F5EFE7]">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Vaishakhi Boutique! I would like to enquire about "${srv.title}".`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A1A1A] hover:text-[#B76E79]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                        Enquire on WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. WHY CHOOSE US */}
        <section className="py-16 sm:py-24 bg-[#F5EFE7] border-y border-[#EAE1D7]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
                The Vaishakhi Difference
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] mt-2">
                Why Choose Vaishakhi Boutique
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WHY_CHOOSE_US.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 space-y-3"
                  >
                    <div className="h-10 w-10 flex items-center justify-center bg-[#F5EFE7] border border-[#EAE1D7] text-[#B76E79]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-lg text-[#1A1A1A]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#77716D] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. FASHION GALLERY */}
        <section id="gallery" className="py-16 sm:py-24 bg-[#FFFDF9]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
                Editorial Lookbook
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] mt-2">
                Fashion &amp; Craftsmanship Gallery
              </h2>
              <p className="text-sm text-[#77716D] mt-2">
                Filter by category to explore our editorial showcases and boutique uploads. Click any image for a full-screen preview.
              </p>
            </div>

            <GallerySection items={gallery} googlePhotos={googlePhotos} />

            <div className="text-center mt-10">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#FFFDF9] transition-colors px-6 py-3 text-xs tracking-[0.16em] uppercase font-medium"
              >
                Open Full Gallery Page
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 9. CUSTOMER REVIEWS (Google Places API + Verified Boutique Reviews) */}
        <CustomerReviewsSection
          googleStatus={googleStatus}
          manualTestimonials={testimonials}
        />

        {/* 10. APPOINTMENT & CONTACT + GOOGLE MAPS */}
        <section id="contact" className="py-16 sm:py-24 bg-[#FFFDF9]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
                Visit or Connect
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] mt-2">
                Book an Appointment &amp; Contact Us
              </h2>
              <p className="text-sm text-[#77716D] mt-2">
                Visit our boutique in Akkayyapalem, Visakhapatnam or request a consultation slot online.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-8">
                <AppointmentForm />
                <ContactForm />
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="bg-[#F5EFE7] border border-[#EAE1D7] p-6 sm:p-8 space-y-5">
                  <div>
                    <p className="text-[11px] tracking-[0.22em] uppercase text-[#C8A96B] font-medium">
                      Boutique Details
                    </p>
                    <h3 className="font-serif text-2xl text-[#1A1A1A] mt-1">
                      {settings.business_name}
                    </h3>
                  </div>

                  <div className="space-y-4 text-sm text-[#1A1A1A]">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-[#B76E79] shrink-0 mt-1" />
                      <div>
                        <p className="font-medium">Address</p>
                        <p className="text-xs text-[#77716D] mt-0.5 leading-relaxed">
                          {settings.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="h-4 w-4 text-[#B76E79] shrink-0 mt-1" />
                      <div>
                        <p className="font-medium">Phone &amp; WhatsApp</p>
                        <a
                          href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                          className="text-xs text-[#77716D] hover:text-[#1A1A1A] mt-0.5 block"
                        >
                          {settings.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="h-4 w-4 text-[#B76E79] shrink-0 mt-1" />
                      <div>
                        <p className="font-medium">Working Hours</p>
                        <p className="text-xs text-[#77716D] mt-0.5">
                          {settings.working_hours}
                        </p>
                        <p className="text-[11px] text-[#77716D]/80 mt-0.5">
                          {settings.closing_note}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <a
                      href={BRAND.phoneHref}
                      className="inline-flex items-center justify-center gap-1.5 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] py-2.5 px-3 text-xs tracking-[0.14em] uppercase font-medium transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call Now
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        "Hello Vaishakhi Boutique, I would like directions / details to visit your Akkayyapalem boutique."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 border border-[#1A1A1A] bg-[#FFFDF9] text-[#1A1A1A] hover:bg-[#EAE1D7] py-2.5 px-3 text-xs tracking-[0.14em] uppercase font-medium transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                      WhatsApp
                    </a>
                  </div>
                </div>

                {/* Google Maps Embed */}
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
                  <div className="p-4 flex flex-wrap items-center justify-between gap-2 bg-[#FFFDF9] border-t border-[#EAE1D7]">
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
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </div>
  );
}
