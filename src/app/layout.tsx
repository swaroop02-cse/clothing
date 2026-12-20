import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Poppins, Inter } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/lib/constants";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vaishakhi Boutique | Designer Boutique & Custom Stitching in Akkayyapalem, Visakhapatnam",
    template: "%s | Vaishakhi Boutique Visakhapatnam",
  },
  description:
    "Vaishakhi Boutique in Akkayyapalem, Visakhapatnam — Where Your Style Meets Perfect Craftsmanship. Designer sarees, half sarees, model blouses, bridal maggam work, machine embroidery, birthday frocks & bespoke custom stitching.",
  keywords: [
    "Vaishakhi Boutique Visakhapatnam",
    "Boutique in Akkayyapalem",
    "Designer Boutique in Vizag",
    "Women's Boutique in Visakhapatnam",
    "Designer Blouse Stitching Vizag",
    "Maggam Work in Visakhapatnam",
    "Half Sarees in Vizag",
    "Saree Pre-Pleating Visakhapatnam",
    "Custom Dress Stitching Vizag",
    "Bridal Blouse Designs Visakhapatnam",
    "Birthday Frocks in Vizag",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: BRAND.name,
    title: "Vaishakhi Boutique | Elegance Tailored to Your Style",
    description:
      "Discover designer sarees, half sarees, bridal maggam work, model blouses & bespoke custom stitching at Vaishakhi Boutique, Akkayyapalem, Visakhapatnam.",
    images: [
      {
        url: "/images/col-half-saree.jpg",
        width: 900,
        height: 1200,
        alt: "Vaishakhi Boutique — Luxury Indian Designer Saree & Custom Stitching in Visakhapatnam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaishakhi Boutique | Designer Boutique in Visakhapatnam",
    description:
      "Where Your Style Meets Perfect Craftsmanship. Bespoke Indian fashion, maggam work & custom stitching in Akkayyapalem, Vizag.",
    images: ["/images/col-half-saree.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: BRAND.name,
    description:
      "Women's designer boutique in Akkayyapalem, Visakhapatnam offering half sarees, designer sarees, model blouses, bridal maggam work, machine embroidery, custom dress stitching, saree pre-pleating, birthday frocks, and dry cleaning services.",
    slogan: BRAND.tagline,
    telephone: BRAND.phoneDisplay,
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Akkayyapalem",
      addressLocality: "Visakhapatnam",
      addressRegion: "Andhra Pradesh",
      postalCode: "530016",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
      },
    ],
    areaServed: {
      "@type": "City",
      name: "Visakhapatnam",
    },
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${poppins.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-[#FFFDF9] text-[#1A1A1A] antialiased pb-16 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
