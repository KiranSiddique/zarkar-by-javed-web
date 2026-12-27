// Collection categories are configurable. Assigned imagery is chosen by visual
// appearance only. Occasion labels are suggestions to be confirmed by the brand.
// No prices, stock levels or launch dates are stated here.

export type OutfitImage = {
  src: string;
  alt: string;
  caption: string;
};

export type Collection = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  occasions: string[];
  images: OutfitImage[];
};

const o = (file: string, alt: string): OutfitImage => ({
  src: `/images/outfits/${file}.jpeg`,
  alt,
  caption: "Design inspiration — Zarkar by Javed",
});

export const outfitImages = {
  champagneGownMaroonBorder1: o("outfit-champagne-gown-maroon-border-01", "Champagne gown with maroon border and embroidered panel"),
  champagneGownMaroonBorder2: o("outfit-champagne-gown-maroon-border-02", "Champagne gown with maroon border in a palace hall"),
  champagneBlushDupatta: o("outfit-champagne-blush-dupatta-01", "Champagne embroidered outfit with blush pink dupatta"),
  blushMaroonAccent: o("outfit-blush-pink-maroon-accent-01", "Blush pink outfit with maroon embroidered accent"),
  powderBlueEmbroidered: o("outfit-powder-blue-embroidered-01", "Powder blue embroidered outfit with layered hem"),
  champagneEmbroideredSuit: o("outfit-champagne-embroidered-suit-01", "Champagne embroidered suit in an arched hall"),
  creamEmbroideredSuit: o("outfit-cream-embroidered-suit-01", "Cream embroidered suit with floral backdrop"),
  ivoryEmbellishedNeckline: o("outfit-ivory-embellished-neckline-01", "Ivory outfit with embellished neckline"),
  sageBlushDupatta1: o("outfit-sage-blush-dupatta-01", "Sage green outfit with blush pink dupatta"),
  champagneGownDoorway: o("outfit-champagne-gown-doorway-01", "Champagne gown framed by a carved doorway"),
  powderBlueGownFlorals: o("outfit-powder-blue-gown-florals-01", "Powder blue gown with florals and arches"),
  blushRedMotif: o("outfit-blush-pink-red-motif-01", "Blush pink outfit with red motif detail"),
  ivoryShararaEmbellished: o("outfit-ivory-sharara-embellished-01", "Ivory embellished outfit with wide trousers"),
  sageBlushDupatta2: o("outfit-sage-blush-dupatta-02", "Sage green outfit with blush dupatta in a hall"),
};

const I = outfitImages;

// Newly supplied looks (converted to JPEG). Index matches the supplied file order.
const n = (idx: number, alt: string): OutfitImage => ({
  src: `/images/outfits-new/look-${String(idx).padStart(2, "0")}.jpeg`,
  alt,
  caption: "Design inspiration — Zarkar by Javed",
});
import { kidsImages } from "@/data/gallery";

export const collections: Collection[] = [
  {
    slug: "bridal-wear",
    title: "Bridal Wear",
    shortDescription: "Heirloom-level craftsmanship for the most important day.",
    description:
      "Bridal pieces are designed around your ceremony, your colour story and the level of embroidery you want. Begin with a consultation and we will shape the silhouette, fabric and detailing together.",
    occasions: ["Nikkah", "Barat", "Walima"],
    images: [
      n(31, "Red embroidered bridal ensemble with dupatta"),
      n(4, "Bridal design with a soft pink ombre skirt"),
      n(26, "Red embroidered bridal lehenga with dupatta"),
    ],
  },
  {
    slug: "luxury-formal-wear",
    title: "Luxury Formal Wear",
    shortDescription: "Refined silhouettes for formal evenings.",
    description:
      "Structured, elegant outfits for formal events. Fabric, embroidery density and proportion can be adapted to the venue and your personal style.",
    occasions: ["Formal Event", "Walima"],
    images: [
      n(22, "Grey embroidered gown with sequin detail"),
      n(0, "Cream embroidered outfit with purple floral detail"),
    ],
  },
  {
    slug: "party-wear",
    title: "Party Wear",
    shortDescription: "Statement pieces with movement and sparkle.",
    description:
      "Party outfits designed to move beautifully under the lights. Choose lighter fabrics, bolder colours or selective embellishment.",
    occasions: ["Party", "Festive Occasion"],
    images: [
      I.powderBlueGownFlorals,
      n(1, "Blue embroidered gown with sequin detail"),
    ],
  },
  {
    slug: "semi-formal-wear",
    title: "Semi-Formal Wear",
    shortDescription: "Polished looks for dinners, gatherings and daytime events.",
    description:
      "Semi-formal designs balance comfort and elegance, with modest embroidery and versatile colour palettes.",
    occasions: ["Casual Wear", "Party"],
    images: [
      I.champagneBlushDupatta,
      n(16, "Black embroidered outfit with sheer dupatta"),
    ],
  },
  {
    slug: "luxury-pret",
    title: "Luxury Pret",
    shortDescription: "Elevated ready-to-wear sensibility, with custom options.",
    description:
      "Luxury pret-inspired designs with a refined finish. Availability, sizing and pricing are confirmed directly with the brand.",
    occasions: ["Formal Event", "Casual Wear"],
    images: [
      n(30, "Powder blue co-ord with embroidered dupatta"),
      n(25, "Rust asymmetric set with embroidered wide trousers"),
    ],
  },
  {
    slug: "casual-everyday-wear",
    title: "Casual & Everyday Wear",
    shortDescription: "Effortless elegance for everyday life.",
    description:
      "Softer fabrics, understated embroidery and comfortable cuts for daily wear. A good starting point for first-time custom orders.",
    occasions: ["Casual Wear"],
    images: [
      I.blushMaroonAccent,
      n(14, "Maroon and beige outfit with embroidered dupatta"),
    ],
  },
  {
    slug: "festive-collection",
    title: "Festive Collection",
    shortDescription: "Celebration-ready designs for festive gatherings.",
    description:
      "Festive outfits with rich colour and detailed work. Ideal for Eid and other celebrations.",
    occasions: ["Festive Occasion"],
    images: [
      I.champagneGownMaroonBorder2,
      n(8, "Teal embroidered sharara set"),
    ],
  },
  {
    slug: "engagement-wear",
    title: "Engagement Wear",
    shortDescription: "Soft, romantic pieces for the engagement.",
    description:
      "Light, romantic palettes and delicate embroidery for engagement ceremonies.",
    occasions: ["Engagement"],
    images: [
      n(10, "Light blue embroidered gown with sheer cape"),
      n(18, "Maroon ombre embellished gown with sheer sleeves"),
    ],
  },
  {
    slug: "mehndi-wear",
    title: "Mehndi Wear",
    shortDescription: "Vibrant, expressive looks for the mehndi evening.",
    description:
      "Bright colours and expressive embroidery suited to a mehndi celebration.",
    occasions: ["Mehndi"],
    images: [
      n(9, "Mustard embroidered sharara set"),
    ],
  },
  {
    slug: "barat-wear",
    title: "Barat Wear",
    shortDescription: "Grand, statement outfits for the barat.",
    description:
      "Richly detailed outfits designed for the barat, with heavier embroidery and luxurious fabric options.",
    occasions: ["Barat"],
    images: [
      n(15, "Red layered embroidered gown"),
      n(34, "Maroon velvet ensemble with gold embroidery, for the barat"),
    ],
  },
  {
    slug: "walima-wear",
    title: "Walima Wear",
    shortDescription: "Graceful, elegant outfits for the walima.",
    description:
      "Elegant designs for the walima reception, balancing modesty, detail and comfort.",
    occasions: ["Walima"],
    images: [
      I.creamEmbroideredSuit,
      n(7, "Gold embroidered formal ensemble"),
    ],
  },
  {
    slug: "nikkah-wear",
    title: "Nikkah Wear",
    shortDescription: "Serene, timeless looks for the nikkah.",
    description:
      "Soft, timeless palettes and delicate finishing for the nikkah ceremony.",
    occasions: ["Nikkah"],
    images: [
      I.ivoryShararaEmbellished,
    ],
  },
  {
    slug: "customized-couture",
    title: "Customized Couture",
    shortDescription: "Your idea, drawn and crafted by Zarkar by Javed.",
    description:
      "Bring your own inspiration. Our custom couture process turns your references, colours and measurements into a bespoke outfit.",
    occasions: ["Other"],
    images: [
      n(12, "Navy embroidered outfit with diamond motif"),
      n(20, "Black velvet outfit with embroidered dupatta"),
    ],
  },
  {
    slug: "luxury-velvet-collection",
    title: "Luxury Velvet Collection",
    shortDescription: "Rich velvet ensembles with hand-finished embroidery.",
    description:
      "Velvet outfits in deep, luxurious shades, with embroidery and dupattas styled for winter weddings and formal evenings. Fabric weight and embroidery density are confirmed with the brand.",
    occasions: ["Formal Event", "Walima", "Barat"],
    images: [
      n(2, "Emerald green velvet outfit with gold embroidered panels"),
      n(13, "Maroon velvet outfit with peacock embroidery and sheer dupatta"),
      n(5, "Navy velvet gown with sheer dupatta and celestial embroidery"),
    ],
  },
  {
    slug: "saree-collection",
    title: "Saree Collection",
    shortDescription: "Embellished sarees with ready blouse options.",
    description:
      "Sarees with embellished borders and fine net drapes. Blouse styling and fabric are discussed with the brand before ordering.",
    occasions: ["Party", "Formal Event", "Engagement"],
    images: [
      n(29, "Blush pink embellished saree with sheer net drape"),
      n(28, "Cream embroidered saree with gold detailing"),
    ],
  },
  {
    slug: "kids-collection",
    title: "Kids' Collection",
    shortDescription: "Festive and party outfits for young girls.",
    description:
      "Embellished outfits for children, designed for festive and celebration days. Sizes, fabric and embroidery are discussed with the brand before ordering.",
    occasions: ["Festive Occasion", "Party"],
    images: kidsImages.map((k) => ({ src: k.src, alt: k.alt, caption: k.caption })),
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}
