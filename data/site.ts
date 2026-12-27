import { brandLinks } from "@/data/brand";

// Announcement bar. Set text to "" to hide it.
export const announcement = {
  text: "Happy New Year Sale till 5 January 2027 · Free shipping in Pakistan · 10% off worldwide",
};

export const site = {
  name: "Zarkar by Javed",
  tagline: "Custom Couture",
  description:
    "Premium Pakistani custom couture by Zarkar by Javed. Bespoke stitched and unstitched outfits, personalised embroidery, and custom colour and fabric choices.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  // Official WhatsApp ordering number (international format, no +, no spaces)
  whatsappNumber: brandLinks.whatsappOrders.international,
  whatsappDisplay: "+92 310 5635166",
  instagramUrl: brandLinks.instagram.url,
  instagramHandle: brandLinks.instagram.handle,
  tiktokUrl: brandLinks.tiktok.url,
  whatsappChannelUrl: brandLinks.whatsappChannel.url,
  googleOrderFormUrl: brandLinks.googleOrderForm.url,
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL ?? "",
  address: "",
  location: "",
} as const;

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Collections", href: "/collections" },
  { label: "Custom Couture", href: "/custom-couture" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
] as const;
