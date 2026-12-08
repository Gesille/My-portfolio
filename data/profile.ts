// ─────────────────────────────────────────────────────────────
//  YOUR DETAILS — edit everything about you in this one file.
//  Every page reads from here, so the numbers never disagree again.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Giselle Georges",
  firstName: "Giselle",
  role: "Software Engineer",
  tagline: "Web, Mobile & WordPress Developer",
  location: "St. John's, Antigua and Barbuda",
  country: "Antigua & Barbuda",

  // ⬇ Your years of experience. Change this ONE number and every page updates.
  yearsExperience: 2,

  email: "gezelgeorges@gmail.com",
  phone: "+1 (268) 778-5517",
  whatsapp: "12687785517", // digits only, used for wa.me links
  cv: "/cv/Giselle_Georges_CV.pdf",
  photo: "/me.webp",
  photoAlt: "/me-2.webp",

  languages: "Arabic (native), English",
  nationality: "Antiguan and Barbudan",
  availability: "Available for freelance projects",

  intro:
    "I design and build web apps, mobile apps and WordPress websites for real businesses — from HR platforms and retail systems to restaurant websites across Antigua.",

  about: [
    "I'm a software engineer based in Antigua with hands-on experience building and deploying production systems for real businesses — including a live HR recruitment & customer-feedback platform and a retail system synced with Odoo ERP.",
    "I work across the full stack with Next.js, Node.js, TypeScript, MongoDB and Flutter, and I build WordPress websites for restaurants and companies across Antigua. I care about clean UI, fast pages and software that people actually use every day.",
  ],

  socials: [
    { label: "GitHub", href: "https://github.com/Gesille", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/giselle-georges-1b7331224",
      icon: "linkedin",
    },
    { label: "Instagram", href: "https://www.instagram.com/neocraftedtech", icon: "instagram" },
  ] as const,
};

export const whatsappLink = (text = "Hi Giselle! I saw your portfolio and I'd like to talk about a project.") =>
  `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;
