export const BRAND = {
  name: "Vaishakhi Boutique",
  tagline: "Where Your Style Meets Perfect Craftsmanship.",
  brandPromise: "Your Dream Design. Our Expert Craftsmanship.",
  finalMessage: "Your Style. Our Creativity. Perfectly Crafted.",
  heroHeadline: "Elegance Tailored to Your Style.",
  heroDescription:
    "Discover beautiful designer collections, personalized stitching and exquisite fashion craftsmanship at Vaishakhi Boutique.",
  aboutHeading: "Crafting Fashion with Personal Attention.",
  announcement: "ALL MODELS OF STITCHING AVAILABLE!",
  phoneDisplay: "+91 88860 78899",
  phoneHref: "tel:+918886078899",
  whatsappNumber: "918886078899",
  address: "Akkayyapalem, Visakhapatnam, Andhra Pradesh 530016, India",
  city: "Visakhapatnam",
  locality: "Akkayyapalem",
  state: "Andhra Pradesh",
  postalCode: "530016",
  workingHours: "Daily from 10:00 AM onwards",
  closingNote: "Closing hours subject to confirmation — please call or WhatsApp before visiting late evening.",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Vaishakhi+Boutique+Akkayyapalem+Visakhapatnam+Andhra+Pradesh+530016",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Akkayyapalem,Visakhapatnam,Andhra+Pradesh+530016",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Akkayyapalem,Visakhapatnam,Andhra+Pradesh+530016&output=embed",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encoded}`;
}

export const GALLERY_CATEGORIES = [
  "All",
  "Half Sarees",
  "Designer Sarees",
  "Bridal Collections",
  "Party Wear",
  "Designer Dresses",
  "Birthday Frocks",
  "Model Blouses",
  "Jewellery and Accessories",
  "Maggam Work",
  "Embroidery Work",
  "Boutique Interior",
  "Special Collections",
  "General Gallery",
] as const;

export const APPOINTMENT_SERVICES = [
  "Designer Blouse Stitching",
  "Bridal Outfit & Maggam Work",
  "Half Saree Customisation",
  "Designer Saree & Pre-Pleating",
  "Custom Dress / Anarkali Stitching",
  "Birthday Frock Stitching",
  "Machine Embroidery",
  "Custom Fitting & Alterations",
  "Dry Cleaning & Saree Care",
  "General Boutique Consultation",
] as const;
