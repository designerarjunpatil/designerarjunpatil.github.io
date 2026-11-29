/* =========================================================
   CASE STUDY CONTENT — one block per project, keyed by its slug.
   (Slugs are set in js/content.js; the page address is  projects/<slug>/ )
   Anything left empty ("" or []) shows a clearly marked placeholder on the page.
   Never add work, dates or details you cannot show.

   Fields
     cover     hero image, e.g. "assets/work/pizzaasta/cover.jpg"
     coverRatio  the cover image's own width / height, e.g. "3 / 2" (default 16 / 9)
     processText the creative-process paragraphs (separate paragraphs with a blank line); overview and objective also accept several paragraphs
     type      e.g. "Client Project" (shown next to the category; hidden when empty)
     year      only if confirmed, e.g. "2024"   (hidden when empty)
     intro     optional; overrides the short description from content.js
     overview  what the brand / project is about
     objective the brief or creative challenge
     role      what YOU did on this project (already filled from your approved descriptions)
     process   list of steps you can actually show, e.g.
               { title: "Initial concept", text: "…", src: "assets/work/pizzaasta/sketch.jpg" }
     gallery   the final designs, in the order they should appear, e.g.
               { src: "assets/work/pizzaasta/logo.jpg", label: "Logo", layout: "full" }
               layout: "full" (one large image) · "half" (two side by side) · "third" (three side by side) · "wide" (large with a smaller one) · "tall" (portrait)
               optional  ratio: "4/5"  to control the shape of the frame
               optional  group: "Logo Design"  starts a sub-heading above that image (and the images after it, until the group changes)
     summary   one short closing paragraph
   ========================================================= */
window.CASES = {
  "pizzaasta":            {
    cover: "assets/work/pizzaasta/cover-signboard.jpg", coverRatio: "2576 / 1717", year: "", intro: "",
    overview: "PIZZAASTA is a modern urban pizzeria bringing together the warmth of Italian-inspired pizza culture and a contemporary dining experience.",
    objective: "The objective was to create a distinctive brand identity that captures PIZZAASTA's modern urban positioning while reflecting the warmth and character of pizza culture.\n\nThe identity should establish a consistent brand presence through its logo, typography, colour palette and visual elements, with applications across packaging and brand communication.",
    role: ["Logo design", "Brand identity", "Packaging", "Social media creatives"],
    processText: "The creative direction was built around the idea of combining Italian-inspired pizza culture with a contemporary urban identity.\n\nThe process focused on developing a recognisable visual language through the logo, expressive typography, carefully selected brand colours and pizza-inspired graphic elements.\n\nThese elements were brought together to create consistency across the brand identity and its different applications.",
    process: [],
    gallery: [
      { src: "assets/work/pizzaasta/brand-identity-presentation.jpg", label: "Pizzaasta – brand identity presentation", layout: "full", ratio: "1350 / 1688", group: "Brand Identity" },
      { src: "assets/work/archive-02-pizzaasta.jpg", label: "Pizzaasta – pizza box packaging mockup", layout: "half", ratio: "1084 / 1451", group: "Packaging & Mockups" },
      { src: "assets/work/archive-01-pizzaasta.jpg", label: "Pizzaasta – social media creative", layout: "half", ratio: "1800 / 2250", group: "Social Media Creatives" }
    ],
    summary: "The completed PIZZAASTA identity brings together distinctive visual elements and a cohesive design language, creating a recognisable brand presence across its identity, packaging and communication."
  },
  "coco-bites":           {
    cover: "assets/work/coco-bites/cover-signboard.jpg", coverRatio: "1672 / 941", type: "Client Project", year: "", intro: "",
    overview: "COCO BITES & BREWS brings together the rich aroma of freshly brewed coffee and the irresistible appeal of freshly made waffles. The brand offers a warm and inviting café experience for people who enjoy everyday moments of indulgence.",
    objective: "The objective was to create a distinctive visual identity that captures the brand's welcoming personality while balancing the bold character of coffee with the playful appeal of waffles.\n\nThe identity needed to establish a memorable and consistent brand presence across its visual communication and applications.",
    role: ["Logo design", "Brand identity", "Packaging", "Social media creatives"],
    processText: "The creative direction focused on combining the warmth of coffee culture with the inviting appeal of waffles.\n\nThe visual identity was developed through a carefully selected colour palette, expressive typography and cohesive graphic elements that reflect the brand's personality.\n\nThese elements were brought together to create a consistent visual language across the brand identity and its applications.",
    process: [],
    gallery: [
      { src: "assets/work/coco-bites/brand-identity-presentation.jpg", label: "Coco Bites & Brews – brand identity presentation", layout: "full", ratio: "2061 / 2576", group: "Brand Identity" },
      { src: "assets/work/coco-bites/packaging-espresso-cup.jpg", label: "Coco Bites & Brews – branded coffee cup mockup", layout: "third", ratio: "1122 / 1402", group: "Packaging & Mockups" },
      { src: "assets/work/archive-03-coco-bites.jpg", label: "Coco Bites & Brews – cup carrier mockup", layout: "third", ratio: "1122 / 1402", group: "Packaging & Mockups" },
      { src: "assets/work/archive-04-coco-bites.jpg", label: "Coco Bites & Brews – paper bag mockup", layout: "third", ratio: "1122 / 1402", group: "Packaging & Mockups" }
    ],
    summary: "COCO BITES & BREWS brings coffee and waffles together through a warm, distinctive and cohesive visual identity, creating a memorable presence for the café brand."
  },
  "vijaya-cosmetic":      {
    cover: "assets/work/vijaya-cosmetic/featured-serum.jpg", coverRatio: "1672 / 941", year: "", type: "Conceptual Personal Branding Project", intro: "",
    overview: "VIJAYA COSMETICS is a premium botanical skincare brand built around the idea of inner victory, natural beauty and self-confidence. The brand brings together the wisdom of botanical ingredients and the thoughtful approach of modern skincare science to promote healthy-looking skin and everyday self-care.\n\nIts identity combines natural inspiration with contemporary elegance, creating a refined, sophisticated and approachable brand presence.",
    objective: "The objective was to develop a distinctive brand identity that communicates natural beauty, confidence, purity and the connection between nature and skincare.\n\nThe design needed to balance botanical influences with a premium contemporary aesthetic while creating a consistent visual language across the brand identity, skincare packaging and other brand applications.",
    role: ["Logo design", "Brand identity", "Packaging"],
    processText: "The creative direction was developed around the concept of inner victory and natural beauty, drawing inspiration from botanical elements, healthy skin, nature and modern skincare.\n\nThe visual identity focuses on a refined and elegant brand expression supported by a nature-inspired green colour palette, warm ivory and neutral tones, sophisticated typography and thoughtful graphic elements.\n\nThe design direction brings together botanical simplicity and contemporary skincare aesthetics to create a visual identity that feels premium, natural, minimal and trustworthy.\n\nThe same visual language is carried across the brand identity, packaging, product mockups and social media creative to establish a cohesive brand experience.",
    process: [],
    gallery: [
      { src: "assets/work/vijaya-cosmetic/brand-identity-presentation.jpg", label: "Vijaya Cosmetics – brand identity presentation", layout: "full", ratio: "1080 / 1350", group: "Brand Identity" },
      { src: "assets/work/vijaya-cosmetic/packaging-radiance-serum-bottle.jpg", label: "Vijaya Cosmetics – Radiance face serum bottle mockup", layout: "full", ratio: "2000 / 1500", group: "Packaging & Mockups" },
      { src: "assets/work/vijaya-cosmetic/packaging-gift-box.jpg", label: "Vijaya Cosmetics – gift box mockup", layout: "half", ratio: "1122 / 1402", group: "Packaging & Mockups" },
      { src: "assets/work/vijaya-cosmetic/packaging-herbal-serum.jpg", label: "Vijaya Cosmetics – Herbal Renew serum and carton mockup", layout: "half", ratio: "1122 / 1402", group: "Packaging & Mockups" },
      { src: "assets/work/vijaya-cosmetic/social-natural-shampoo.jpg", label: "Vijaya Cosmetics – Natural Shampoo social media creative", layout: "full", ratio: "1122 / 1402", group: "Social Media Creatives" }
    ],
    summary: "VIJAYA COSMETICS brings botanical inspiration and contemporary skincare aesthetics together through a refined and sophisticated brand identity.\n\nIts nature-inspired visual language, elegant typography, balanced colour palette and thoughtful brand applications create a distinctive presence that reflects natural beauty, confidence and modern skincare."
  },
  "prana-rituals":        {
    cover: "assets/work/prana-rituals/incense-ceremony.jpg", coverRatio: "1672 / 941", year: "", intro: "",
    overview: "PRANA RITUAL is a contemporary spiritual wellness brand inspired by the connection between nature, energy, mindfulness and traditional rituals. Built around the idea of sacred living, the brand brings meaningful experiences into everyday life through mindful practices and natural elements.\n\nIts identity combines traditional Indian influences with modern minimalism, creating a peaceful, sophisticated, grounded and timeless brand presence.",
    objective: "The objective was to develop a distinctive brand identity that communicates spirituality, inner balance and a connection with nature.\n\nThe design needed to balance traditional symbolism with contemporary aesthetics while establishing a consistent visual language across brand identity, incense packaging and other brand applications.",
    role: ["Brand identity", "Packaging design"],
    processText: "The creative direction was developed around the concept of Nature Meets Spirituality, drawing inspiration from natural elements, ancient spiritual practices, mindfulness and traditional Indian cultural influences.\n\nThe visual identity features a circular emblem containing an intricate botanical illustration with a central flame, symbolising spiritual awakening, inner energy, nature and balance.\n\nThis direction was supported by an earthy colour palette, elegant serif typography, minimal sans-serif elements, delicate graphic illustrations and thoughtful visual details.\n\nThe same visual language was extended across the brand identity, incense packaging, product mockups and other brand applications to create a cohesive brand experience.",
    process: [],
    gallery: [
      { src: "assets/work/archive-07-prana-rituals.jpg", label: "Prana Ritual – brand identity presentation", layout: "full", ratio: "2061 / 2576", group: "Brand Identity" },
      { src: "assets/work/prana-rituals/packaging-gift-box.jpg", label: "Prana Ritual – gift box mockup", layout: "full", ratio: "2576 / 1932", group: "Packaging & Mockups" },
      { src: "assets/work/archive-08-prana-rituals.jpg", label: "Prana Ritual – incense tin mockup", layout: "half", ratio: "1080 / 1350", group: "Packaging & Mockups" },
      { src: "assets/work/prana-rituals/incense-still-life.jpg", label: "Prana Ritual – incense box still life", layout: "half", ratio: "1122 / 1402", group: "Packaging & Mockups" }
    ],
    summary: "PRANA RITUAL brings traditional spiritual influences and contemporary minimalism together through a meaningful and sophisticated brand identity.\n\nIts symbolic emblem, earthy colour palette, refined typography and culturally inspired visual elements create a distinctive brand presence across its identity, incense packaging and visual applications."
  },
  "kobu-care":            {
    cover: "assets/work/kobu-care/cover-tube-collection.jpg", coverRatio: "1672 / 941", year: "", intro: "",
    overview: "KŌBU CARE is a contemporary wellness and self-care brand built around bringing balance, comfort and mindfulness into everyday living. The brand combines modern minimalism with a holistic wellness approach, creating a calm, refreshing and approachable identity. Its visual language reflects simplicity, natural elements and thoughtful everyday care.",
    objective: "The objective was to develop a distinctive brand identity that communicates wellness, balance and everyday self-care. The identity needed to feel contemporary and sophisticated while remaining gentle, natural and approachable. It was important to create a consistent visual presence across the brand identity, packaging and visual communication.",
    role: ["Logo design", "Brand identity"],
    processText: "The creative direction focused on contemporary minimalism and holistic wellness. A custom geometric wordmark, rounded typography, a balanced teal and coral colour palette, soft gradients and organic visual elements were brought together to establish the brand's visual character. The design language was extended across packaging, product presentations and social media creatives to maintain a cohesive brand experience.",
    process: [],
    gallery: [
      { src: "assets/work/archive-09-kobu-care.jpg", label: "Kōbu Care – logo and brand identity presentation", layout: "full", ratio: "1080 / 1350", group: "Brand Identity" },
      { src: "assets/work/kobu-care/social-collection-poster.jpg", label: "Kōbu Care – Meet the Collection social media creative", layout: "half", ratio: "1122 / 1402", group: "Social Media Creatives" },
      { src: "assets/work/kobu-care/social-collection-post.jpg", label: "Kōbu Care – collection social media creative", layout: "half", ratio: "800 / 992", group: "Social Media Creatives" }
    ],
    summary: "KŌBU CARE brings modern design and mindful living together through a distinctive visual identity. Its custom wordmark, refreshing colours, soft visual language, refined packaging and creative communication establish a cohesive brand presence that feels calm, contemporary and approachable."
  },
  "makeup-by-suparna":    { cover: "", year: "", intro: "", overview: "", objective: "", role: ["Brand assets", "Brand guidelines", "Printable brochure"], process: [], gallery: [], summary: "" },
  "cozy-spaces":          { cover: "", year: "", intro: "", overview: "", objective: "", role: ["Branding", "Reel editing"], process: [], gallery: [], summary: "" },
  "madras-farmers-haldi": { cover: "", year: "", intro: "", overview: "", objective: "", role: ["Packaging design"], process: [], gallery: [], summary: "" },
  "rs-interior":          { cover: "", year: "", intro: "", overview: "", objective: "", role: ["Branding"], process: [], gallery: [], summary: "" },
  "rooh":                 { cover: "", year: "", intro: "", overview: "", objective: "", role: ["Restaurant social media creatives", "Video editing"], process: [], gallery: [], summary: "" },
  "global-public-school": { cover: "", year: "", intro: "", overview: "", objective: "", role: ["Social media creatives", "Stories", "Video editing", "Social media handling"], process: [], gallery: [], summary: "" },
  "zu-resto-and-bar": {
    cover: "", noCover: true, year: "", intro: "Brand identity and restaurant branding applications.",
    overview: "ZU RESTO & BAR is a restaurant and bar brand within the food and beverage industry. The project focuses on creating a distinctive visual identity and brand presentation that reflects the restaurant's personality and dining experience.\n\nThe branding is designed to establish a recognisable presence across its visual communication, restaurant-related applications and promotional materials.",
    objective: "The objective was to develop a distinctive and consistent brand identity for ZU RESTO & BAR that creates a memorable visual presence.\n\nThe design needed to communicate the brand through a cohesive combination of logo design, typography, colour usage and supporting graphic elements while ensuring consistency across restaurant branding, menus, promotional materials and other applications.",
    role: ["Logo design", "Brand identity", "Restaurant branding"],
    processText: "The creative process focused on developing a cohesive visual language for ZU RESTO & BAR.\n\nThe brand identity brings together the original logo, typography, colour palette and supporting visual elements to create a recognisable brand expression.\n\nThe same visual direction is carried across restaurant-related applications, menu designs, promotional creatives and other branding materials to maintain consistency throughout the brand experience.",
    process: [],
    gallery: [
      { src: "assets/work/zu-resto-and-bar/logo-variations.jpg", label: "ZU Resto & Bar – logo design and variations", layout: "full", ratio: "1920 / 1080", group: "Logo Design" },
      { src: "assets/work/zu-resto-and-bar/brand-identity-presentation.jpg", label: "ZU Resto & Bar – brand identity presentation", layout: "full", ratio: "1080 / 1350", group: "Brand Identity" },
      { src: "assets/work/zu-resto-and-bar/application-menu.jpg", label: "ZU Resto & Bar – menu design", layout: "full", ratio: "1800 / 2106", group: "Restaurant Branding & Applications" },
      { src: "assets/work/zu-resto-and-bar/application-signboard.jpg", label: "ZU Resto & Bar – illuminated signboard mockup", layout: "half", ratio: "2000 / 1500", group: "Restaurant Branding & Applications" },
      { src: "assets/work/zu-resto-and-bar/application-gift-box.jpg", label: "ZU Resto & Bar – branded box mockup", layout: "half", ratio: "2000 / 1333", group: "Restaurant Branding & Applications" }
    ],
    summary: "ZU RESTO & BAR brings its restaurant identity and visual communication together through a cohesive branding approach.\n\nThe logo, typography, colour direction and supporting applications create a distinctive and consistent brand presence across its restaurant and promotional touchpoints."
  },
  "rehwaj-heritage-emporio": {
    cover: "", noCover: true, year: "", intro: "Brand identity and fashion branding applications.",
    overview: "REHWAJ HERITAGE EMPORIUM is a clothing brand within the fashion and lifestyle space. The brand name reflects a connection with heritage and traditional clothing, bringing cultural inspiration into the world of fashion.\n\nThe project focuses on presenting the brand through a distinctive visual identity and a cohesive fashion branding experience.",
    objective: "The objective was to establish a recognisable brand presence through a consistent visual identity that represents the brand name and its connection with fashion and heritage.\n\nThe design direction focuses on creating a refined and memorable brand presentation that can be applied across clothing labels, packaging, brand communication and other fashion-related applications.",
    role: ["Brand identity", "Fashion branding applications"],
    processText: "The creative direction focuses on presenting the brand through a cohesive fashion identity while maintaining the original REHWAJ HERITAGE EMPORIUM logo.\n\nThe visual presentation brings together the brand logo, typography, colour usage and supporting graphic elements to create a consistent identity across different brand touchpoints.\n\nThe branding approach is extended across fashion-related applications and promotional visuals to establish a recognisable and professionally presented brand experience.",
    process: [],
    gallery: [
      { src: "assets/work/rehwaj-heritage-emporio/brand-identity-presentation.jpg", label: "Rehwaj Heritage Emporio – brand identity presentation", layout: "full", ratio: "1080 / 1350", group: "Brand Identity" },
      { src: "assets/work/rehwaj-heritage-emporio/application-shopping-bag.jpg", label: "Rehwaj Heritage Emporio – shopping bag mockup", layout: "half", ratio: "1080 / 1350", group: "Fashion Branding & Applications" },
      { src: "assets/work/rehwaj-heritage-emporio/application-heritage-collection.jpg", label: "Rehwaj Heritage Emporio – velvet pouch, collection card and heritage accessories", layout: "half", ratio: "1122 / 1402", group: "Fashion Branding & Applications" },
      { src: "assets/work/rehwaj-heritage-emporio/application-stationery-envelopes.jpg", label: "Rehwaj Heritage Emporio – stationery envelope mockup", layout: "full", ratio: "1672 / 941", group: "Fashion Branding & Applications" }
    ],
    summary: "REHWAJ HERITAGE EMPORIUM brings fashion and heritage together through a distinctive brand presentation.\n\nThe identity and its supporting visual applications create a consistent brand experience, helping establish a recognisable presence across clothing, packaging and fashion communication."
  }
};
