// Journal content. All entries are DRAFT content pending brand approval.

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  status: "draft" | "outline";
  body?: string[];
  image?: string;
  imageAlt?: string;
  seoTitle?: string;
  metaDescription?: string;
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  label?: string;
  publishedAt?: string;
};

// Body conventions: "## " = H2, "### " = H3, [text](/path) = internal link.
const bridalGuide: JournalPost = {
  slug: "how-to-choose-pakistani-bridal-dress-custom-couture",
  title: "How to Choose the Perfect Pakistani Bridal Dress: A Complete Guide to Custom Couture",
  excerpt:
    "A practical guide to choosing a Pakistani bridal dress: fabric, colour, embroidery, stitched or unstitched, and how custom couture works.",
  status: "draft",
  label: "Draft Content — Pending Brand Approval",
  seoTitle: "How to Choose a Pakistani Bridal Dress | Custom Couture Guide",
  metaDescription:
    "Learn how to choose a Pakistani bridal dress: fabric, colour, embroidery, stitched or unstitched options and the custom couture process.",
  primaryKeyword: "Pakistani bridal dresses",
  secondaryKeywords: ["custom bridal dresses Pakistan", "bridal lehenga Pakistan", "custom embroidery dresses", "bespoke Pakistani couture"],
  image: "/images/outfits/outfit-champagne-gown-doorway-01.jpeg",
  imageAlt: "Champagne gown with embroidered detailing framed by a carved doorway, shown as bridal design inspiration",
  body: [
    "A Pakistani bridal dress is rarely chosen in a single afternoon. It is shaped by the ceremonies that surround it, the families involved, the venue, the season and the bride’s own sense of comfort. Many brides search for Pakistani bridal dresses online and find a sea of images with little guidance on how to make the right decision. This guide walks through the choices that matter most, so the final outfit feels considered rather than rushed.",
    "## Start with the ceremony, not the dress",
    "Most Pakistani weddings include several events, and each one asks for something different. A nikkah is often intimate and calm. A mehndi is expressive and colourful. A barat is usually the grandest moment of the celebrations, while a walima often has a more relaxed, elegant mood. Before you look at silhouettes, write down the events you are dressing for and how you want to feel at each one. This simple exercise helps you decide whether you need one statement piece or several outfits that work together.",
    "### Plan the number of looks",
    "Some brides commission one central bridal outfit and wear a complementary design for the other events. Others prefer a clear progression, moving from softer tones at the nikkah to bolder colours at the barat. There is no fixed rule. The important thing is to plan early so that fittings, fabric sourcing and embroidery work do not compete for the same weeks.",
    "## Choosing the right bridal fabric",
    "Fabric shapes how an outfit moves, how it photographs and how it feels after several hours of wear. The best choice depends on the silhouette, the climate of the event and the level of embroidery you have in mind.",
    "### Organza, net and chiffon",
    "Organza holds its shape well and catches light, which makes it a popular choice for structured bridal pieces and dupattas. Net is light and airy, often used as a base for layered embroidery. Chiffon drapes softly and suits flowing silhouettes. If you want the outfit to move with you during the day, chiffon or chiffon net can be a comfortable option. If you want clean, sculpted lines, organza is usually more forgiving.",
    "### Silk and raw silk",
    "Silk and raw silk offer a richer drape and a more formal finish. They suit evening ceremonies and heavier embroidery, but they can feel warm in summer weddings. Ask about the weight of the fabric and how the embroidery will sit on it. A good designer will explain these trade-offs before cutting any cloth.",
    "## Colour: beyond the traditional palette",
    "Bridal colour is personal. Red and maroon remain strong favourites, yet ivory, champagne, blush pink, sage green and pastel blue are also widely chosen for different ceremonies. When selecting a colour, consider three things: your skin tone, the lighting of the venue and the palette of the décor and other family outfits. A colour that looks luminous in a studio can look flat under warm hall lighting, so it helps to see fabric swatches in natural light before you decide.",
    "Bring a single reference to your consultation. It can be a swatch, a photograph of a favourite piece or a shade from your venue décor. The custom colour option on the [Custom Couture](/custom-couture) order form lets you describe or pick a shade that the design team can refine with you.",
    "## Embroidery that suits your style",
    "Embroidery is where a Pakistani bridal dress becomes truly personal. Techniques such as zari, zardozi, dabka, sequins, pearls and thread work each create a different texture and level of richness.",
    "### Zari, zardozi and dabka",
    "Zari uses metallic thread to create fine, shimmering patterns. Zardozi adds richer, more dimensional work, often with metal wire and embellishments. Dabka creates raised patterns that catch light. These techniques are time-intensive, so discuss the timeline early if you are considering heavy embroidery.",
    "### Minimal or heavy: how to decide",
    "A minimal approach might use delicate thread work along the neckline and hem, leaving the rest of the outfit clean. A heavy approach covers the bodice, sleeves or a central panel with dense work. Many brides choose a middle path: detailed embroidery on one area and softer work elsewhere. Look at the [Collections](/collections) page to see how different levels of work appear across categories, then describe the balance you want.",
    "## Stitched or unstitched for a bridal outfit",
    "Stitched outfits arrive ready to wear after the final fitting. Unstitched packages give you the fabric pieces, which are then tailored to your measurements. Stitched outfits can save time, while unstitched packages offer flexibility if you want to adjust the cut or pair the fabric with a different style later. Many brides ask for guidance here, and that is a sensible approach. The right choice depends on your timeline, your comfort with fittings and how much detail you want to control.",
    "## How the custom process works",
    "A custom bridal outfit begins with a conversation. Share your ceremony, your preferred silhouette, the fabric and colour you are drawn to, any embroidery preferences and your measurements or fitting needs. Attach reference images if you have them. The design team then confirms what is possible within your timeline and agrees the details with you before work begins.",
    "Pricing, fabric availability, design details and delivery timelines are always confirmed directly with the brand. Submitting a form is the start of a conversation, not an order confirmation.",
    "## Final thoughts",
    "The perfect Pakistani bridal dress is the one that suits your ceremony, your colours, your comfort and your story. Take time to plan the events, understand the fabric options, choose colours thoughtfully and decide how much embroidery feels right. When you are ready, a short message on WhatsApp is often the easiest next step, and the team will guide you from there.",
  ],
};

const colourGuide: JournalPost = {
  "slug": "pakistani-bridal-dress-colours",
  "title": "How to Choose the Perfect Colour for Your Wedding Outfit",
  "excerpt": "A guide to Pakistani bridal dress colours for Mehndi, Barat and Walima, with notes on how fabric and embroidery change a shade.",
  "status": "draft",
  "label": "Draft Content — Pending Brand Approval",
  "seoTitle": "Pakistani Bridal Dress Colours: A Colour Guide for Every Occasion",
  "metaDescription": "Discover Pakistani bridal dress colours, elegant wedding colour ideas and beautiful combinations for Mehndi, Barat, Nikkah and Walima.",
  "primaryKeyword": "Pakistani bridal dress colours",
  "secondaryKeywords": [
    "Pakistani wedding dress colours",
    "wedding dress colour ideas",
    "bridal colour combinations"
  ],
  "image": "/images/outfits/outfit-blush-pink-maroon-accent-01.jpeg",
  "imageAlt": "Blush pink outfit with a maroon embroidered accent, shown as bridal colour inspiration",
  "body": [
    "Choosing the perfect wedding outfit is one of the most exciting parts of preparing for your special day. From timeless reds and rich maroons to delicate pastels and elegant champagne shades, Pakistani bridal dress colours offer endless possibilities for expressing your personal style. The right colour brings together your outfit’s fabric, embroidery, silhouette and overall appearance.",
    "Whether you are planning your Mehndi, Nikkah, Barat or Walima, your wedding outfit should reflect the occasion and your individual preferences. At Zarkar by Javed, custom couture brings your vision to life through personalised choices of colour, fabric, embroidery and design.",
    "## Popular Pakistani Bridal Dress Colours",
    "Pakistani wedding fashion continues to celebrate traditional colours while embracing fresh and contemporary combinations. Many brides now choose a different colour palette for each wedding function instead of repeating the same shade for every occasion. This allows each outfit to have its own character while keeping the overall wedding wardrobe cohesive.",
    "Deep red, burgundy, wine and maroon remain timeless choices for traditional bridal looks. For brides who prefer softer shades, champagne, ivory, blush pink, lavender and powder blue offer an elegant alternative. Emerald green, mustard, sage and antique gold also provide beautiful inspiration for festive and formal wedding outfits.",
    "Bridal fashion changes from season to season, so your own taste is the best guide. You can browse the [bridal collection](/collections/bridal-wear) and the [festive collection](/collections/festive-collection) to see how colour and embroidery work together in real designs.",
    "For more ideas, read [Rangreza’s bridal trend guide for 2026-27](https://rangreza.pk/blog/pakistani-bridal-dress-trends-2026) and browse the [Elaan Studio bridal collection](https://www.elaanstudio.com/collections/bridal) to see how other brands style colour and embroidery.",
    "## Choosing Wedding Dress Colours for Every Occasion",
    "Every wedding function has a different atmosphere, and your outfit colour can help express its personality. When selecting your wedding wardrobe, consider the event, your preferred style, embroidery details and the overall look you want to create.",
    "### Mehndi: Vibrant and Playful Colour Combinations",
    "Mehndi celebrations are the perfect opportunity to experiment with bright and cheerful colours. Mustard yellow, emerald green, orange, pistachio and vibrant pink are beautiful choices for a festive appearance. These shades can be styled with colourful threadwork, mirror embellishments, gota details and contrasting dupattas. You can see more ideas in the [mehndi collection](/collections/mehndi-wear).",
    "If you prefer something more distinctive, consider combinations such as mustard with emerald green, yellow with pink or orange with antique gold. A carefully balanced colour palette can make your outfit look expressive without overwhelming its design.",
    "### Barat: Timeless Reds and Rich Jewel Tones",
    "For many brides, the Barat is the perfect occasion to embrace traditional bridal elegance. Classic red, deep maroon, burgundy, wine and ruby shades create a rich and sophisticated appearance. These colours pair beautifully with intricate gold embroidery, zardozi, dabka and carefully placed embellishments. Explore the [barat collection](/collections/barat-wear) for inspiration.",
    "Traditional red is not your only option, though. Deep emerald, rust, plum and other rich shades can also create a distinctive bridal look. The key is to choose a colour that reflects your personality and complements the embroidery and overall silhouette.",
    "### Walima: Elegant Pastels and Soft Neutrals",
    "Walima outfits offer an opportunity to explore softer and more refined colour palettes. Champagne, ivory, blush pink, dusty rose, powder blue, lavender and sage green are beautiful choices for brides who prefer understated elegance. You can see examples in the [walima collection](/collections/walima-wear).",
    "These shades work particularly well with delicate silver embroidery, pearl details, fine threadwork and subtle embellishments. A flowing maxi, an elegant pishwas or a beautifully designed lehenga can complete the look while allowing the colour and craftsmanship to stand out.",
    "## How Fabric and Embroidery Influence Bridal Colours",
    "The beauty of a wedding outfit depends on more than its colour. Fabric texture, embroidery placement and finishing details all influence the final appearance of your design. The same shade can look quite different depending on the fabric and embellishments selected.",
    "For example, velvet can give deeper colours a rich and luxurious appearance, while organza and net can create a lighter, delicate effect. Tissue and other fabric options can also add interesting texture and dimension. Discuss your preferred fabric choices with your couture designer to understand which options complement your chosen colour. Fabric availability is confirmed with the brand.",
    "### Choosing the Right Embroidery and Colour Combination",
    "Embroidery brings depth and personality to your wedding outfit. Antique gold and traditional zardozi details can complement warm shades such as red, maroon and mustard, while silver embellishments can create an elegant finish on blush, ivory and pastel blue.",
    "You can also experiment with tone-on-tone embroidery, contrasting threadwork and delicate embellishment patterns. The aim is to create harmony between the base colour, the embroidery and the overall design. Every detail should contribute to a cohesive and beautifully finished outfit.",
    "## Create Your Dream Wedding Look with Custom Couture",
    "Your wedding outfit should feel personal rather than simply follow a trend. [Custom couture](/custom-couture) gives you the freedom to explore different colours, fabrics, embroidery styles and silhouettes according to your preferences. Whether you envision a traditional bridal lehenga, a contemporary formal maxi or an elegant festive outfit, every design choice contributes to your final look.",
    "At Zarkar by Javed, bespoke stitched and unstitched outfits allow you to bring your individual ideas into your wardrobe. You can discuss your preferred colour palette, fabric options, embroidery details and fit to develop a design that reflects your vision. Explore our [collections](/collections) for inspiration, then discover our [Custom Couture](/custom-couture) service to begin planning your personalised outfit.",
    "## Conclusion",
    "Choosing the perfect wedding colour is about finding the balance between tradition, personal style and beautiful craftsmanship. Whether you love classic reds for your Barat, vibrant shades for your Mehndi or elegant pastels for your Walima, the right combination of fabric, colour and embroidery can make your outfit truly memorable. Let your personality guide your choices.",
    "Share your wedding occasion, preferred colours and fabric preferences with Zarkar by Javed through our [Custom Couture](/custom-couture) page or connect with us on WhatsApp. Let us help bring your dream wedding outfit to life through personalised couture."
  ]
};

export const journalPostsRaw: JournalPost[] = [


  {
    slug: "custom-couture-vs-ready-to-wear",
    title: "Custom Couture vs Ready-to-Wear: What Changes When an Outfit Is Made for You",
    excerpt:
      "A practical guide to how custom couture differs from ready-to-wear, and how to decide which suits your occasion.",
    status: "draft",
    image: "/images/outfits/outfit-champagne-blush-dupatta-01.jpeg",
    imageAlt: "Champagne embroidered outfit with blush pink dupatta",
    body: [
      "Shopping for an outfit usually begins with a size chart and a handful of photographs. Ready-to-wear clothing is designed to fit the widest possible range of people, which means it is designed for nobody in particular. Custom couture begins from the opposite direction. It starts with you: your measurements, your colour instincts, the occasion you are dressing for and the kind of embroidery that makes you feel like yourself.",
      "The most visible difference is fit. A pattern cut for you follows your shoulders, bust, waist and length rather than asking you to adapt to the nearest standard size. Even small adjustments, such as sleeve length or the depth of a neckline, change how an outfit sits on the body. When a garment is fitted properly, it looks effortless, and that quiet confidence is what most clients remember long after the event.",
      "Fabric is the second difference. In ready-to-wear, the fabric is chosen in advance and repeated across many pieces. In custom couture, the fabric is a decision you make together with the designer. Chiffon moves beautifully and suits flowing silhouettes, organza holds structure and catches light, and silk or raw silk offers a richer drape for formal evenings. Choosing a fabric is not only about appearance. It also affects comfort in heat, how the embroidery sits and how the outfit will need to be maintained after the event.",
      "Embroidery is where custom work becomes distinctive. A ready-made piece offers the placement and density chosen by someone else. A custom piece lets you decide where the work begins and ends. You might prefer a delicate border along the hem and sleeves with a clean, open bodice, or a heavier panel of zari and dabka at the front. Describing the look you want, and sharing reference images, helps the design team understand your vision before any fabric is cut.",
      "Colour is the third difference. Ready-to-wear colours are fixed. With custom couture you can ask for a specific shade, match an outfit to a bridal palette or adjust a colour so it flatters your complexion under evening light. The most useful approach is to bring a single reference, such as a swatch, a photograph of a favourite piece or a colour from a venue or décor board, and let the designer refine it.",
      "Timelines are the trade-off. Custom work takes longer than selecting something from a rail. Consultation, fabric sourcing, pattern making, stitching and fitting all need time, and bridal or wedding-season orders benefit from early planning. Clear communication matters here. Confirm the expected timeline, the fitting appointments and the final delivery date before committing to the design.",
      "A useful test is to imagine the photographs. Think about the moment you will look back on in ten years, and how you want to feel while standing in front of the camera. If the answer is confidence, comfort and a sense that the outfit belongs to you alone, custom couture is usually worth the extra time. If the answer is speed and convenience for a short, informal gathering, a well-chosen ready-to-wear piece can be the sensible option. Neither choice is wrong. The goal is to match the level of care to the importance of the occasion.",
      "So how do you choose? Ready-to-wear suits a last-minute, simple occasion where a near-fit is acceptable. Custom couture suits moments you will remember and photograph for years: a bridal ceremony, an engagement, a nikkah or a walima. It also suits anyone who has struggled to find a fit that works across the shoulders, or who wants an outfit that reflects their own taste rather than the season's most common look.",
      "At Zarkar by Javed, the custom process begins with a conversation. Share your occasion, your preferred cut, the fabric and colours you are drawn to and any measurements you have. Our team will guide you through the options, explain what is possible within your timeline and confirm every detail with you before work begins. Pricing and availability are always confirmed directly with the brand, so there are no surprises at the final stage.",
    ],
  },
  { slug: "pakistani-bridal-fashion", title: "Pakistani Bridal Fashion: Building a Look Around Your Ceremony", excerpt: "How to think about bridal outfits across the nikkah, mehndi, barat and walima.", status: "outline" },
  { slug: "latest-formal-wear-trends", title: "Latest Formal Wear Trends", excerpt: "Silhouettes, palettes and detailing shaping formal wear.", status: "outline" },
  { slug: "choosing-the-perfect-bridal-fabric", title: "How to Choose the Perfect Bridal Fabric", excerpt: "Comparing organza, net, silk and raw silk for bridal pieces.", status: "outline" },
  { slug: "traditional-pakistani-embroidery", title: "Traditional Pakistani Embroidery", excerpt: "A guide to zari, zardozi, dabka, sequins and thread work.", status: "outline" },
  { slug: "mehndi-outfit-inspiration", title: "Mehndi Outfit Inspiration", excerpt: "Colour and embroidery ideas for the mehndi evening.", status: "outline" },
  { slug: "wedding-guest-fashion", title: "Wedding Guest Fashion", excerpt: "Dressing beautifully as a guest without outshining the couple.", status: "outline" },
  { slug: "luxury-pret-styling", title: "Luxury Pret Styling", excerpt: "Styling refined pret pieces with accessories and dupattas.", status: "outline" },
  { slug: "how-to-choose-outfit-colors", title: "How to Choose Outfit Colors", excerpt: "Matching colour to skin tone, venue and season.", status: "outline" },
  { slug: "stitched-vs-unstitched-outfits", title: "Stitched vs Unstitched Outfits", excerpt: "What to consider before choosing stitched or unstitched.", status: "outline" },
];

export const journalPosts: JournalPost[] = [colourGuide, bridalGuide, ...journalPostsRaw];

export function getPost(slug: string) {
  return journalPosts.find((p) => p.slug === slug);
}
