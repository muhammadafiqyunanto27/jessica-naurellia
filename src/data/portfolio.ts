export type ProjectCategory =
  | "All"
  | "Meibie Beauty"
  | "Ambrogio Couture"
  | "Baree Official";

export type EditorialSpan = "portrait" | "landscape";

export interface ProjectItem {
  id: string;
  title: string;
  brand: string;
  category: Exclude<ProjectCategory, "All">;
  role: string;
  platform: string;
  image: string;
  fit?: "cover" | "contain";
  objectPosition?: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  level: string;
  period: string;
  notes?: string;
}

export interface ComcardItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  aspect: "portrait" | "silhouette";
  objectPosition?: string;
}

export interface LookbookSlide {
  id: string;
  title: string;
  brand: string;
  role: string;
  platform: string;
  image: string;
  aspect: EditorialSpan;
  objectPosition?: string;
  description: string;
}

export const PROFILE = {
  name: "Jessica Naurellia",
  shortName: "Jessica N.",
  tagline: "Model · Talent · Muse · Content Creator · Affiliator",
  roles: ["Model", "Talent", "Muse", "Content Creator", "Affiliator"],
  location: "Bekasi – Jakarta",
  birthDate: "15 Oktober 2007",
  stats: {
    height: "160 cm",
    weight: "46 kg",
    brandsCount: "6+ Brands",
  },
  bio: "Pribadi yang disiplin dan tepat waktu dengan ambisi kuat untuk terus berkembang. Terbiasa melangkah keluar dari zona nyaman, memandang setiap tantangan sebagai proses bertumbuh, dan berkomitmen menghadirkan hasil terbaik di depan kamera—baik dalam produksi katalog, live streaming commerce, maupun kolaborasi kreatif bersama tim.",
  pdfUrl: "/Jessica-Naurellia-CV-Portfolio.pdf",
  pdfFilename: "Jessica-Naurellia-CV-Portfolio.pdf",
  heroPrimaryImage: "/images/enhanced/comcard-pink-closeup.webp",
  heroSecondaryImage: "/images/enhanced/hero-pink-umbrella.webp",
  aboutImages: {
    primary: "/images/enhanced/portrait-stairs.webp",
    secondary: "/images/enhanced/portrait-pink-selfie.webp",
  },
  contacts: {
    whatsappBooking: {
      display: "0822-2005-8800",
      href: "https://wa.me/6282220058800",
      label: "Booking & Collaboration",
    },
    whatsappDirect: {
      display: "+62 852 1616 7543",
      href: "https://wa.me/6285216167543",
      label: "Direct Line (CV)",
    },
    email: {
      display: "jessnau15@gmail.com",
      href: "mailto:jessnau15@gmail.com",
    },
    instagram: {
      handle: "@jsscllia",
      href: "https://instagram.com/jsscllia",
    },
    tiktok: {
      handle: "@jejessii.n",
      href: "https://tiktok.com/@jejessii.n",
    },
    linkedin: {
      handle: "in/jessicanaurellia",
      href: "https://www.linkedin.com/in/jessicanaurellia-492a113b2/",
    },
  },
};

export const BRANDS = [
  { name: "Meibie Beauty (Vilmei)", category: "Beauty & Fragrance" },
  { name: "Ambrogio Couture", category: "Fashion Catalog" },
  { name: "Baree Official", category: "Apparel & Basics" },
  { name: "Harlette", category: "Skincare Affiliate" },
  { name: "Make It Makarizo", category: "Fragrance & Hair" },
  { name: "BW Wedding", category: "Wedding Organizer" },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-trisakti",
    institution: "Trisakti School of Management",
    level: "Higher Education · Business & Management",
    period: "2025 – Sekarang",
    notes: "Aktif di organisasi kemahasiswaan serta dipercaya sebagai MC acara kampus.",
  },
  {
    id: "edu-marsudirini",
    institution: "SMA Marsudirini Bekasi",
    level: "Senior High School",
    period: "2022 – 2025",
  },
  {
    id: "edu-pax",
    institution: "SMP Pax Ecclesia",
    level: "Junior High School",
    period: "2019 – 2022",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-bw-wedding",
    role: "Wedding Organizer",
    organization: "BW Wedding",
    period: "2026 – Sekarang",
    type: "Event Operations",
    highlights: [
      "Mengelola dan membantu pelaksanaan acara pernikahan secara terstruktur dan tepat waktu.",
      "Berkoordinasi aktif dengan tim internal, klien, serta berbagai vendor acara.",
    ],
  },
  {
    id: "exp-live-host",
    role: "Live Host & Content Creator (Freelance)",
    organization: "Various Beauty, Fragrance & Fashion Brands",
    period: "Ongoing",
    type: "Live Commerce & UGC",
    highlights: [
      "Menjadi host live streaming untuk mempromosikan produk skincare, parfum, dan fashion secara mandiri maupun tim.",
      "Berinteraksi aktif dengan audiens, menjelaskan detail & keunggulan produk, serta mendorong peningkatan engagement dan penjualan.",
    ],
  },
  {
    id: "exp-meibie",
    role: "Brand Collaboration & Affiliator",
    organization: "Meibie Beauty (Vilmei)",
    period: "Campaign & Affiliate",
    type: "Beauty & Perfume",
    highlights: [
      "Memproduksi konten review parfum dan gift set sesuai brief brand serta deadline.",
      "Mengarahkan audiens ke tautan afiliasi dengan storytelling visual yang persuasif.",
    ],
  },
  {
    id: "exp-ambrogio",
    role: "Model Katalog & Fashion Muse",
    organization: "Ambrogio Couture",
    period: "Lookbook & Reels",
    type: "Fashion Modeling",
    highlights: [
      "Menjadi model foto produk untuk kebutuhan katalog, lookbook Instagram, dan TikTok fashion.",
      "Membawakan beragam arahan gaya busana mulai dari chic monochrome hingga feminine pastel.",
    ],
  },
  {
    id: "exp-baree",
    role: "Content Creator",
    organization: "Baree Official",
    period: "Brand Campaign",
    type: "Short-Form Video",
    highlights: [
      "Membuat konten kreatif TikTok untuk promosi produk seamless essentials dan meningkatkan brand awareness.",
      "Mengolah hook, copywriting visual, serta penyampaian dialog di depan kamera.",
    ],
  },
  {
    id: "exp-harlette",
    role: "Affiliate Marketer",
    organization: "Harlette",
    period: "Skincare Campaign",
    type: "Affiliate Content",
    highlights: [
      "Menghasilkan konten promosi skincare yang selaras dengan brief dan kebutuhan kampanye brand.",
    ],
  },
  {
    id: "exp-makarizo",
    role: "Affiliate Marketer",
    organization: "Make It Makarizo",
    period: "TikTok Review",
    type: "Fragrance Content",
    highlights: [
      "Membuat konten TikTok berupa review jujur dan promosi produk parfum.",
    ],
  },
  {
    id: "exp-campus",
    role: "MC & Campus Organization",
    organization: "Trisakti School of Management",
    period: "2025 – Sekarang",
    type: "Public Speaking",
    highlights: [
      "Aktif berkontribusi dalam kegiatan organisasi kemahasiswaan.",
      "Bertugas sebagai Master of Ceremony (MC) untuk berbagai acara kampus.",
    ],
  },
];

export const SKILLS = {
  hard: [
    "On-Camera Performance",
    "Content Creation (TikTok & IG)",
    "Live Streaming Hosting",
    "Basic Photo & Video Editing",
    "Social Media Content Planning",
    "Social Media Marketing Awareness",
    "Visual Branding Sense",
    "Fashion & Creative Direction",
    "Script Reading",
    "Dialogue Delivery & Voice Projection",
    "Copywriting",
  ],
  soft: [
    "Strong Communication Skills",
    "Public Speaking & Presentation",
    "Creative Thinking & Concepting",
    "Time & Task Management",
    "Collaborative Teamwork",
    "Fast Adaptability",
    "Detail-Oriented",
    "Problem Solving",
    "Continuous Learning Mindset",
  ],
};

/* 6 Unique Signature Highlights for Lookbook Slider (EVEN count) */
export const LOOKBOOK_SLIDES: LookbookSlide[] = [
  {
    id: "lb-meibie-set",
    title: "Angel Baby & Yummy Perfume",
    brand: "Meibie Beauty (Vilmei)",
    role: "Talent & Affiliator",
    platform: "Campaign Shoot",
    image: "/images/enhanced/proj-meibie-set-2.webp",
    aspect: "portrait",
    objectPosition: "center 16%",
    description:
      "Kampanye kolaborasi parfum Meibie Beauty dengan set dekorasi floral bernuansa pink.",
  },
  {
    id: "lb-ambrogio-pink",
    title: "Icy Pink Pantone OOTD",
    brand: "Ambrogio Couture",
    role: "Fashion Model",
    platform: "TikTok OOTD",
    image: "/images/enhanced/proj-ambrogio-blue-peplum.webp",
    aspect: "portrait",
    objectPosition: "center 16%",
    description:
      "Konten OOTD bertema Pantone Icy Pink & Faded Denim untuk koleksi atasan kasual Ambrogio.",
  },
  {
    id: "lb-meibie-vlog",
    title: "Day in The Life x Meibie",
    brand: "Meibie Beauty (Vilmei)",
    role: "Kolaborator TikTok",
    platform: "TikTok Collab",
    image: "/images/enhanced/proj-meibie-vlog.webp",
    aspect: "landscape",
    objectPosition: "center center",
    description:
      "Konten kolaborasi resmi TikTok bersama @meibie.beauty dengan storytelling keseharian.",
  },
  {
    id: "lb-ambrogio-collar",
    title: "Baby Pink Collar Blouse",
    brand: "Ambrogio Couture",
    role: "Fashion Model",
    platform: "TikTok Lookbook",
    image: "/images/enhanced/proj-ambrogio-pink-collar.webp",
    aspect: "portrait",
    objectPosition: "center 15%",
    description:
      "Showcase blouse berkerah baby pink dengan potongan ruffle yang manis dan wearable.",
  },
  {
    id: "lb-ambrogio-stairs",
    title: "Elodie Cardigan Duo",
    brand: "Ambrogio Couture",
    role: "Catalog Model",
    platform: "Instagram Feed",
    image: "/images/enhanced/proj-ambrogio-duo-stairs.webp",
    aspect: "portrait",
    objectPosition: "center 12%",
    description:
      "Lookbook kardigan Elodie putih dan pink dengan konsep pose editorial tangga.",
  },
  {
    id: "lb-baree-reward",
    title: "Payday Self-Reward",
    brand: "Baree Official",
    role: "Creator & Host",
    platform: "TikTok Video",
    image: "/images/enhanced/proj-baree-self-reward.webp",
    aspect: "portrait",
    objectPosition: "center 14%",
    description:
      "Konsep storytelling bertema self-reward dengan delivery dialog yang natural dan engaging.",
  },
];

/* 8 Unique Portrait Archive Plates (Even across All=8, Meibie=2, Ambrogio=4, Baree=2) */
export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-meibie-blazer",
    title: "Pink Blazer & Plaid Skirt",
    brand: "Meibie Beauty (Vilmei)",
    category: "Meibie Beauty",
    role: "Model & Affiliator",
    platform: "Social Campaign",
    image: "/images/enhanced/proj-meibie-white-lace.webp",
    fit: "cover",
    objectPosition: "center 18%",
    description:
      "Styling blazer pink dan platform heels untuk menghadirkan karakter feminin yang playful.",
  },
  {
    id: "proj-meibie-white-lace",
    title: "White Lace — Angel Baby",
    brand: "Meibie Beauty (Vilmei)",
    category: "Meibie Beauty",
    role: "Talent & Creator",
    platform: "Product Feature",
    image: "/images/enhanced/proj-meibie-pink-blazer.webp",
    fit: "cover",
    objectPosition: "center 16%",
    description:
      "Konsep busana lace putih lembut untuk menonjolkan karakter aroma manis dan elegan.",
  },
  {
    id: "proj-ambrogio-blue-peplum",
    title: "Sky Blue Peplum",
    brand: "Ambrogio Couture",
    category: "Ambrogio Couture",
    role: "Model & Muse",
    platform: "TikTok Showcase",
    image: "/images/enhanced/proj-ambrogio-pink-ootd.webp",
    fit: "cover",
    objectPosition: "center 12%",
    description:
      "Tampilan atasan peplum biru pastel dipadukan dengan rok putih flowy untuk katalog resort.",
  },
  {
    id: "proj-ambrogio-caramel",
    title: "Caramel Lace-Trim Top",
    brand: "Ambrogio Couture",
    category: "Ambrogio Couture",
    role: "Catalog Model",
    platform: "TikTok Fashion",
    image: "/images/enhanced/proj-ambrogio-caramel.webp",
    fit: "cover",
    objectPosition: "center 14%",
    description:
      "Pemotretan atasan cokelat karamel beraksen renda putih dalam suasana indoor lounge.",
  },
  {
    id: "proj-ambrogio-pink-grid",
    title: "Belle Top Collage",
    brand: "Ambrogio Couture",
    category: "Ambrogio Couture",
    role: "Model Katalog",
    platform: "Instagram Feed",
    image: "/images/enhanced/proj-ambrogio-pink-grid.webp",
    fit: "contain",
    objectPosition: "center center",
    description:
      "Editorial feed 4-panel untuk Belle Top warna pastel pink dengan nuansa playful.",
  },
  {
    id: "proj-ambrogio-duo-garden",
    title: "Belle Top Duo",
    brand: "Ambrogio Couture",
    category: "Ambrogio Couture",
    role: "Model & Talent",
    platform: "Instagram Reels",
    image: "/images/enhanced/proj-ambrogio-duo-garden.webp",
    fit: "cover",
    objectPosition: "center 14%",
    description:
      "Kampanye duo Belle Top bernuansa pink dan biru untuk koleksi kembar Ambrogio Couture.",
  },
  {
    id: "proj-baree-1",
    title: "Seamless Basics",
    brand: "Baree Official",
    category: "Baree Official",
    role: "Content Creator",
    platform: "TikTok Video",
    image: "/images/enhanced/proj-baree-black-tee.webp",
    fit: "cover",
    objectPosition: "center 14%",
    description:
      "Konten edukasi fashion untuk Coolzy Soft Seamless Bra dari Baree Official.",
  },
  {
    id: "proj-baree-3",
    title: "Clean White Fit",
    brand: "Baree Official",
    category: "Baree Official",
    role: "Content Creator",
    platform: "TikTok Video",
    image: "/images/enhanced/proj-baree-white-top.webp",
    fit: "cover",
    objectPosition: "center 14%",
    description:
      "Demonstrasi kenyamanan dan siluet rapi saat mengenakan atasan putih fitted.",
  },
];

/* 2 Standalone Unique Comcard Portraits (EVEN count) */
export const COMCARD_IMAGES: ComcardItem[] = [
  {
    id: "com-blush",
    title: "Blush Close-Up",
    subtitle: "Natural Soft-Glam Portrait",
    image: "/images/enhanced/comcard-bw-editorial.webp",
    aspect: "portrait",
    objectPosition: "center top",
  },
  {
    id: "com-full",
    title: "Full-Body Silhouette",
    subtitle: "TB 160 cm · BB 46 kg",
    image: "/images/enhanced/comcard-fullbody-strip.webp",
    aspect: "silhouette",
    objectPosition: "center top",
  },
];
