// ─────────────────────────────────────────────────────────────
//  LOGO DESIGNS — shown in the "Logo Design" tab on the Work page.
//  Add a logo: copy one object, put the images in /public/logos/.
// ─────────────────────────────────────────────────────────────

export type LogoDesign = {
  id: string;
  name: string;
  client: string;
  desc: string;
  images: string[];
};

export const logoDesigns: LogoDesign[] = [
  {
    id: "jacquio",
    name: "Jacquio Beach Club",
    client: "NEXT International",
    desc: "Elegant monogram and whale mark for a beachfront restaurant and lounge brand in Antigua — flowing ‘J’ and ‘Q’ letterforms with a fine circular swash, designed in several variations for signage, menus and social media.",
    images: [
      "/logos/jacquio-3.webp",
      "/logos/jacquio-1.webp",
      "/logos/jacquio-2.webp",
      "/logos/jacquio-4.webp",
      "/wordpress/jacquio-logo.webp",
    ],
  },
];
