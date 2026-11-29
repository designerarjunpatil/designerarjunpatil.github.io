/* =========================================================
   EDIT YOUR CONTENT HERE — no other file needs changing
   for contact details, services, gallery images or projects.
   (Keep the quotes and commas exactly as they are.)
   ========================================================= */
window.SITE = {
  name: "Arjun Gawande Patil",
  role: "Graphic & Brand Designer",
  location: "Pune, India",

  // CONTACT DETAILS — update these any time
  email: "arjungawandepatil60@gmail.com",
  phone: "+91 9130220938",
  // WhatsApp link uses the number in international format with digits only
  whatsapp: "https://wa.me/919130220938",
  social: {
    linkedin: "https://www.linkedin.com/in/arjun-gawande-patil/"
  },

  // CONTACT FORM
  // Leave formEndpoint empty to use the email fallback (opens the visitor's
  // email app with the message pre-filled). To receive enquiries directly,
  // create a free form at https://formspree.io and paste its URL below, e.g.
  // "https://formspree.io/f/xxxxxxxx"
  formEndpoint: "",

  // SERVICES — shown as the stacked colour cards.
  // Each card has "previews": small image areas under the title. To show your own work, set src, e.g.
  //   { src: "assets/services/logo-system.jpg", label: "Logo systems" }   (images go in assets/services/)
  // Slots with an empty src are hidden (no placeholder). "showcase" is an optional small heading above the previews.
  // All 16 services appear: 6 as card titles, the rest as tags on the card they belong to.
  services: [
    {
      title: "Brand Identity",
      desc: "A cohesive visual identity so your business looks consistent everywhere customers find it, starting with a distinctive logo.",
      tags: ["Logo Design", "Branding"],
      showcase: "Brand Identity & Brand Language",
      previews: [{ src: "", label: "Logo systems" }, { src: "", label: "Colour palettes" }, { src: "", label: "Typography" }, { src: "", label: "Brand applications" }],
      color: "#f26a46"
    },
    {
      title: "Graphic Design",
      desc: "Clear, eye-catching graphics for everyday business communication, designed to be noticed and remembered.",
      tags: ["Posters", "Banners", "Flyers"],
      showcase: "",
      previews: [{ src: "", label: "Marketing materials" }, { src: "", label: "Advertising creatives" }, { src: "", label: "Visual communication" }],
      color: "#f6c244"
    },
    {
      title: "Advertising Design",
      desc: "Ad and social media visuals with a clear message and a clear next step for your customer.",
      tags: ["Social Media Creatives"],
      showcase: "Social Media Creatives",
      previews: [{ src: "", label: "Instagram posts" }, { src: "", label: "Carousels" }, { src: "", label: "Stories" }, { src: "", label: "Promotional designs" }],
      color: "#5a82f2"
    },
    {
      title: "Packaging Design",
      desc: "Packaging and cover artwork that gives your product and your story a professional first impression.",
      tags: ["Book Covers"],
      showcase: "",
      previews: [{ src: "", label: "Product packaging" }, { src: "", label: "Branded applications" }],
      color: "#3fbf7f"
    },
    {
      title: "Print Design",
      desc: "Print-ready artwork prepared with attention to detail, for both digital and print use.",
      tags: ["Brochures", "Catalogues", "Visiting Cards"],
      showcase: "",
      previews: [{ src: "", label: "Brochures" }, { src: "", label: "Catalogues" }, { src: "", label: "Visiting cards" }],
      color: "#b7a4f5"
    },
    {
      title: "Video Editing",
      desc: "Reels and short videos edited to keep your content engaging and consistent with your brand.",
      tags: ["Premiere Pro", "CapCut", "Filmora"],
      showcase: "",
      previews: [{ src: "", label: "Reels" }, { src: "", label: "Short videos" }],
      color: "#f49bb0"
    }
  ],

  // Options shown in the contact form's "What do you need?" dropdown
  serviceOptions: [
    "Graphic Design", "Logo Design", "Brand Identity", "Branding", "Advertising Design",
    "Social Media Creatives", "Posters", "Banners", "Packaging Design", "Brochures",
    "Catalogues", "Flyers", "Visiting Cards", "Print Design", "Book Covers", "Video Editing"
  ],

  // HOW WORKING TOGETHER WORKS — edit the wording freely
  process: [
    { title: "Discuss", text: "You tell me about your business, your audience and what you need. We agree the scope together." },
    { title: "Design", text: "I develop design directions based on your brief, with a clear reason behind each choice." },
    { title: "Refine", text: "You share feedback and I refine the work until it feels right for your business." },
    { title: "Deliver", text: "You receive final artwork prepared for the digital and print uses you need." }
  ],

  // PROFESSIONAL JOURNEY — exactly five milestones
  // title = employer (or the role itself when freelance); role is shown beneath it
  // optional: add  desc: "What you did there"  to any entry and it appears under the role
  journey: [
    { period: "2022 – 2023", title: "Freelancer Graphic Designer", role: "" },
    { period: "2023", title: "It's Street Coffee", role: "Graphic Designer" },
    { period: "2023 – 2024", title: "24 Ark Media LLP", role: "Graphic Designer" },
    { period: "2024 – Sep 2025", title: "Cultr Media", role: "Graphic Designer" },
    { period: "2026 – Present", title: "Marketing Bots Academy", role: "Graphic Designer" }
  ],

  // VISUAL ARCHIVE — 10 floating slots, in this order:
  //  01-02 Pizzaasta · 03-04 Coco Bites · 05-06 Vijaya Cosmetics · 07 Prana Rituals · 08-09 Makeup by Suparna · 10 Madras Farmers Haldi
  // (original entries Prana Rituals 07, Kobu Care 09 and ZU Resto & Bar 13 were removed from the archive; their image files stay in assets/work/.)
  // Files are in assets/work/. To replace one, save the new file over it (same name).
  // "ratio" is the image's own width / height so it is shown whole, never cropped or stretched.
  // Put images in assets/work/ and set src, e.g. src: "assets/work/poster-1.jpg"
  // An empty src shows a clearly marked placeholder. label = short description for accessibility.
  gallery: [
    { src: "assets/work/archive-01-pizzaasta.jpg", label: "Pizzaasta – archive creative 01", ratio: "1800 / 2250" },
    { src: "assets/work/archive-02-pizzaasta.jpg", label: "Pizzaasta – archive creative 02", ratio: "1084 / 1451" },
    { src: "assets/work/archive-03-coco-bites.jpg", label: "Coco Bites – archive creative 03", ratio: "1122 / 1402" },
    { src: "assets/work/archive-04-coco-bites.jpg", label: "Coco Bites – archive creative 04", ratio: "1122 / 1402" },
    { src: "assets/work/archive-05-vijaya-cosmetics.jpg", label: "Vijaya Cosmetics – archive creative 05", ratio: "1122 / 1402" },
    { src: "assets/work/archive-06-vijaya-cosmetics.jpg", label: "Vijaya Cosmetics – archive creative 06", ratio: "1122 / 1402" },
    { src: "assets/work/archive-08-prana-rituals.jpg", label: "Prana Rituals – archive creative 07", ratio: "1080 / 1350" },
    { src: "assets/work/archive-10-makeup-by-suparna.jpg", label: "Makeup by Suparna – archive creative 08", ratio: "1080 / 1350" },
    { src: "assets/work/archive-11-makeup-by-suparna.jpg", label: "Makeup by Suparna – archive creative 09", ratio: "1821 / 2576" },
    { src: "assets/work/archive-12-madras-farmers-haldi.jpg", label: "Madras Farmers Haldi – archive creative 10", ratio: "1080 / 1350" }
  ],

  // CREATIVE TOOLKIT — grouped. Icons live in assets/icons/ (swap in official logos if you wish)
  toolGroups: [
    {
      label: "Design",
      tools: [
        { name: "Adobe Photoshop", note: "My strongest software", icon: "assets/icons/photoshop.png" },
        { name: "Adobe Illustrator", note: "Logos & vector artwork", icon: "assets/icons/illustrator.png" },
        { name: "CorelDRAW", note: "Vector & print layouts", icon: "assets/icons/coreldraw.png" },
        { name: "Canva", note: "Fast social & marketing graphics", icon: "assets/icons/canva.png" }
      ]
    },
    {
      label: "Video",
      tools: [
        { name: "Adobe Premiere Pro", note: "Video editing", icon: "assets/icons/premiere.png" },
        { name: "CapCut", note: "Short-form video", icon: "assets/icons/capcut.png" },
        { name: "Wondershare Filmora", note: "Video editing", icon: "assets/icons/filmora.png" }
      ]
    },
    {
      label: "AI assistants",
      tools: [
        { name: "Claude", note: "AI assistant", icon: "assets/icons/claude.png" },
        { name: "ChatGPT", note: "AI assistant", icon: "assets/icons/chatgpt.png" },
        { name: "Google Gemini", note: "AI assistant", icon: "assets/icons/gemini.png" },
        { name: "Meta AI", note: "AI assistant", icon: "assets/icons/metaai.png" }
      ]
    }
  ],

  // REELS / VIDEOS — shown in the "Selected Videos" section as vertical 9:16 cards (3 to 4 reels).
  // Add one entry per reel:
  //   youtube: paste a YouTube / YouTube Shorts link (or the 11-character video id), OR
  //   file:    a video file you upload, e.g. "assets/reels/reel-1.mp4"
  //   fallback: optional H.264 copy used only by browsers that cannot decode the original (HEVC) file
  //   thumb:   cover image (vertical looks best), e.g. "assets/reels/reel-1.jpg"
  //   preview: optional short silent clip that plays when the visitor hovers the card
  // Empty entries show a 9:16 placeholder.
  videos: [
    { title: "Reel 01", category: "", youtube: "", file: "assets/reels/reel-01-coazy.mp4", thumb: "assets/reels/reel-01-coazy.jpg", preview: "" },
    { title: "Reel 02", category: "", youtube: "", file: "assets/reels/reel-02-coazy.mp4", thumb: "assets/reels/reel-02-coazy.jpg", preview: "" },
    { title: "Reel 03", category: "", youtube: "", file: "assets/reels/reel-03-coazy.mp4", thumb: "assets/reels/reel-03-coazy.jpg", preview: "" },
    { title: "Reel 04", category: "", youtube: "", file: "assets/reels/reel-04-coazy.mp4", thumb: "assets/reels/reel-04-coazy.jpg", preview: "" }
  ],

  // FEATURED PROJECTS — exactly 7, in this order (the case-study counter and Previous/Next use this list).
  // image: "assets/work/your-image.jpg" (leave "" for a placeholder). link is optional. Page address: projects/<slug>/
  projects: [
    { slug: "pizzaasta", title: "Pizzaasta", category: "Brand Identity", client: "", desc: "Logo design, brand identity, packaging and social media creatives.", image: "assets/work/pizzaasta/cover-signboard.jpg", link: "" },
    { slug: "coco-bites", title: "Coco Bites & Brews", category: "Brand Identity", client: "", desc: "Logo design, brand identity, packaging and social media creatives.", image: "assets/work/coco-bites/cover-signboard.jpg", link: "" },
    { slug: "vijaya-cosmetic", title: "Vijaya Cosmetics", category: "Brand Identity", client: "", desc: "Logo design, brand identity and packaging.", image: "assets/work/vijaya-cosmetic/featured-serum.jpg", link: "" },
    { slug: "prana-rituals", title: "Prana Rituals", category: "Packaging", client: "", desc: "Brand identity and packaging design.", image: "assets/work/prana-rituals/packaging-gift-box.jpg", link: "" },
    { slug: "kobu-care", title: "Kobu Care", category: "Brand Identity", client: "", desc: "Logo design and brand identity.", image: "assets/work/kobu-care/featured-collection.jpg", link: "" },
    { slug: "rehwaj-heritage-emporio", title: "Rehwaj Heritage Emporio", category: "Brand Identity", client: "", desc: "", image: "assets/work/rehwaj-heritage-emporio/featured-stationery.jpg", link: "" },
    { slug: "zu-resto-and-bar", title: "ZU Resto & Bar", category: "Brand Identity", client: "", desc: "", image: "assets/work/zu-resto-and-bar/featured-brand-box.jpg", link: "" }
  ],

  // ARCHIVED PROJECTS — no longer featured. Not listed or linked anywhere on the site, but their pages
  // (projects/<slug>/) and content (js/projects-data.js) are kept and still open from their own address.
  archivedProjects: [
    { slug: "makeup-by-suparna", title: "Makeup by Suparna", category: "Brand Guidelines", client: "", desc: "Brand assets, brand guidelines and printable brochure.", image: "", link: "" },
    { slug: "cozy-spaces", title: "Cozy Spaces", category: "Branding", client: "", desc: "Branding and reel editing.", image: "", link: "" },
    { slug: "madras-farmers-haldi", title: "Madras Farmers Haldi", category: "Packaging", client: "", desc: "Packaging design.", image: "", link: "" },
    { slug: "rs-interior", title: "RS Interior", category: "Branding", client: "", desc: "Branding.", image: "", link: "" },
    { slug: "rooh", title: "ROOH", category: "Social Media", client: "", desc: "Restaurant social media creatives and video editing.", image: "", link: "" },
    { slug: "global-public-school", title: "Global Public School", category: "Social Media", client: "", desc: "Social media creatives, stories, video editing and social media handling.", image: "", link: "" }
  ]
};
