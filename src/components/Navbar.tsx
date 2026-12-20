"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Calendar, Phone } from "lucide-react";
import { BRAND } from "@/lib/constants";

const NAV_ITEMS = [
  { label: "Home", href: "/", match: "/" },
  { label: "About Us", href: "/about", match: "/about" },
  {
    label: "Collections",
    href: "/collections",
    match: "/collections",
    children: [
      { label: "All Collections", href: "/collections" },
      { label: "Half Sarees", href: "/collections#half-sarees" },
      { label: "Designer Sarees", href: "/collections#designer-sarees" },
      { label: "Model Blouses", href: "/collections#model-blouses" },
      { label: "Designer Dresses", href: "/collections#designer-dresses" },
      { label: "Birthday Frocks", href: "/collections#birthday-frocks" },
      { label: "Jewellery & Accessories", href: "/collections#jewellery-accessories" },
    ],
  },
  {
    label: "Our Services",
    href: "/services",
    match: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "Stitching & Custom Designing", href: "/services#stitching" },
      { label: "Maggam & Embroidery", href: "/services#maggam" },
      { label: "Materials & Dry Cleaning", href: "/services#materials" },
    ],
  },
  { label: "Gallery", href: "/gallery", match: "/gallery" },
  { label: "Customer Reviews", href: "/#reviews", match: "/#reviews" },
  { label: "Contact Us", href: "/contact", match: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (match: string) => {
    if (match === "/") return pathname === "/";
    if (match.startsWith("/#")) return false;
    return pathname.startsWith(match);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#EAE1D7] shadow-sm"
          : "bg-[#FFFDF9]/90 backdrop-blur-sm border-b border-[#EAE1D7]/70"
      }`}
    >
      {/* Top micro-announcement bar */}
      <div className="bg-[#1A1A1A] text-[#F5EFE7] text-[11px] tracking-[0.18em] uppercase py-1.5 px-4 text-center">
        <span>{BRAND.announcement}</span>
        <span className="hidden sm:inline text-[#C8A96B] mx-2">•</span>
        <span className="hidden sm:inline text-[#EAE1D7]">
          Akkayyapalem, Visakhapatnam
        </span>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 lg:h-20 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex flex-col leading-none group shrink-0"
            aria-label="Vaishakhi Boutique Home"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-[0.12em] text-[#1A1A1A] font-semibold group-hover:text-[#B76E79] transition-colors">
              VAISHAKHI
            </span>
            <span className="text-[10px] tracking-[0.34em] uppercase text-[#C8A96B] mt-1 font-medium">
              Boutique • Vizag
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 text-[13px] tracking-wide transition-colors py-2 whitespace-nowrap ${
                      isActive(item.match)
                        ? "text-[#B76E79] font-medium"
                        : "text-[#1A1A1A] hover:text-[#B76E79]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                  </Link>

                  <div
                    className={`absolute left-0 top-full w-64 pt-1 transition-all duration-200 ${
                      openDropdown === item.label
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-1 pointer-events-none"
                    }`}
                  >
                    <div className="bg-[#FFFDF9] border border-[#EAE1D7] shadow-lg py-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2 text-[13px] text-[#1A1A1A] hover:bg-[#F5EFE7] hover:text-[#B76E79] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-[13px] tracking-wide transition-colors py-2 whitespace-nowrap ${
                    isActive(item.match)
                      ? "text-[#B76E79] font-medium"
                      : "text-[#1A1A1A] hover:text-[#B76E79]"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-1.5 text-xs tracking-wide text-[#77716D] hover:text-[#1A1A1A] transition-colors px-2 py-1.5"
              aria-label={`Call ${BRAND.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5 text-[#C8A96B]" />
              <span className="hidden 2xl:inline">{BRAND.phoneDisplay}</span>
            </a>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] transition-colors px-5 py-2.5 text-xs tracking-[0.14em] uppercase font-medium whitespace-nowrap"
            >
              <Calendar className="h-3.5 w-3.5" />
              Book Appointment
            </Link>
          </div>

          {/* Mobile / Tablet Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center p-2 text-[#1A1A1A] hover:text-[#B76E79] transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#EAE1D7] bg-[#FFFDF9] max-h-[calc(100vh-7rem)] overflow-y-auto">
          <nav className="px-4 py-4 space-y-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-[#F5EFE7] last:border-b-0 py-1">
                {item.children ? (
                  <div>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="py-2 text-sm font-medium text-[#1A1A1A]"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown(openDropdown === item.label ? null : item.label)
                        }
                        className="p-2 text-[#77716D]"
                        aria-label={`Toggle ${item.label} submenu`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            openDropdown === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {openDropdown === item.label && (
                      <div className="pl-3 pb-2 space-y-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1.5 text-xs text-[#77716D] hover:text-[#B76E79]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-sm font-medium text-[#1A1A1A] hover:text-[#B76E79]"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            <div className="pt-3 flex flex-col gap-2">
              <Link
                href="/book"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center bg-[#1A1A1A] text-[#FFFDF9] py-3 text-xs tracking-[0.16em] uppercase font-medium"
              >
                Book Appointment
              </Link>
              <a
                href={BRAND.phoneHref}
                className="w-full text-center border border-[#EAE1D7] bg-[#F5EFE7] text-[#1A1A1A] py-2.5 text-xs tracking-wider"
              >
                Call {BRAND.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
