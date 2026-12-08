// ─────────────────────────────────────────────────────────────
//  ALL PROJECTS
//  To add a project: copy one object, change the fields, save.
//  It will appear automatically on the Work page (and the home
//  page if `featured: true`). Counts on the site update by themselves.
// ─────────────────────────────────────────────────────────────

export type Category = "wordpress" | "web" | "desktop" | "design";

export const categoryLabels: Record<Category, string> = {
  wordpress: "WordPress",
  web: "Web & Mobile Apps",
  desktop: "Desktop",
  design: "UI/UX & Logo",
};

export type ProjectImage = {
  src: string;
  /** "site"  = normal screenshot (shown with a browser frame)
   *  "page"  = very tall full-page screenshot (scrollable frame)
   *  "phone" = mobile screenshot (shown in a phone frame)
   *  "image" = logo / artwork (shown as-is, no frame)            */
  kind?: "site" | "page" | "phone" | "image";
  alt?: string;
};

export type ProjectLink = { label: string; url: string; type: "live" | "github" | "preview" };

export type Project = {
  slug: string;
  title: string;
  client?: string;
  category: Category;
  /** "live" = public site / in production, "staging" = preview link, "building" = in progress */
  status?: "live" | "staging" | "building";
  year?: string;
  /** One or two sentences shown on the card */
  summary: string;
  /** Bullet points shown when the project is opened */
  highlights: string[];
  tech: string[];
  /** For websites: the live/preview address. Used for the screenshot too. */
  url?: string;
  /** Show the live website inside the project page (default true).
   *  If a site appears blank there (some hosts block this), set to false
   *  and the page will show the full screenshot instead. */
  embed?: boolean;
  /** Leave empty for websites with `url` — a live screenshot is used automatically. */
  images?: ProjectImage[];
  links?: ProjectLink[];
  featured?: boolean;
};

/** Free live screenshot of any public website (WordPress.com mShots).
 *  Want your own screenshot instead? Put it in /public/wordpress/ and
 *  add it to the project's `images`. */
export const liveShot = (url: string, w = 1280, h = 1600) =>
  `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=${w}&h=${h}`;

export const projects: Project[] = [
  // ───────────────────────── WORDPRESS ─────────────────────────
  {
    slug: "big-banana-antigua",
    title: "Big Banana Antigua",
    client: "Big Banana Group",
    category: "wordpress",
    status: "live",
    url: "https://bigbanana-antigua.com/",
    summary:
      "Website for Antigua's iconic “Pizzas in Paradise” restaurant group — menus, delivery, events and careers for the downtown and airport locations.",
    highlights: [
      "Location pages for Downtown (Redcliffe Quay) and V.C. Bird International Airport, airside and landside, each with menu and directions",
      "Delivery, events and careers pages so guests and job seekers find what they need fast",
      "Guest reviews section with a review submission form and a manager team profile",
      "Reservations and enquiries through click-to-call and WhatsApp",
      "Photo galleries and a fully responsive layout for mobile visitors",
    ],
    tech: ["WordPress", "Elementor", "Responsive design", "Forms", "WhatsApp integration"],
    links: [{ label: "Visit live site", url: "https://bigbanana-antigua.com/", type: "live" }],
    featured: true,
  },
  {
    slug: "maia-south-point",
    title: "MAIA at South Point",
    client: "South Point Antigua",
    category: "wordpress",
    status: "staging",
    url: "https://1321850.us12.myftpupload.com/",
    summary:
      "Waterfront restaurant, lounge and sushi bar in English Harbour — with SevenRooms table booking, online ordering and events.",
    highlights: [
      "Table reservations integrated with SevenRooms",
      "Online ordering page and menus for the restaurant, sushi bar and lounge",
      "Events pages for private events, weddings and private jet catering",
      "Newsletter signup, Tripadvisor reviews, WhatsApp, phone and email contact",
      "Image-led design with photo galleries to sell the waterfront experience",
    ],
    tech: ["WordPress", "Elementor", "SevenRooms", "Online ordering", "Newsletter"],
    links: [{ label: "View preview", url: "https://1321850.us12.myftpupload.com/", type: "preview" }],
    featured: true,
  },
  {
    slug: "the-larder-antigua",
    title: "The Larder, Antigua",
    client: "The Larder",
    category: "wordpress",
    status: "staging",
    url: "https://1328408.us12.myftpupload.com/",
    summary:
      "Gourmet deli café & sushi bar — flipbook menus for every meal, a loyalty club, catering and a WhatsApp/email daily-menu signup.",
    highlights: [
      "Flipbook PDF menu viewer: daily specials, breakfast, small bites, sushi, mains, beverages and Restaurant Week",
      "Loyalty club, catering, gelato and salad bar sections",
      "Sign-up form to receive the daily menu by WhatsApp or email",
      "Online ordering, careers and contact pages",
      "Click-to-call, WhatsApp and social links (Instagram, Facebook, Tripadvisor)",
    ],
    tech: ["WordPress", "Elementor", "PDF flipbook", "Forms", "Online ordering"],
    links: [{ label: "View preview", url: "https://1328408.us12.myftpupload.com/", type: "preview" }],
    featured: true,
  },
  {
    slug: "next-international",
    title: "NEXT International Ltd",
    client: "NEXT International",
    category: "wordpress",
    status: "staging",
    url: "https://1337540.us12.myftpupload.com/",
    summary:
      "Corporate site for a Caribbean import, logistics and design-supply company operating since 1999.",
    highlights: [
      "Services: sourcing & procurement, logistics & customs, interiors, hospitality supply, installation and project management",
      "Showroom, case studies and careers pages",
      "Partner-brand logo grid (Italian, Spanish, German, UK and US makers)",
      "“Request a quote” calls-to-action and interactive hover/tap service cards",
      "Link-through to affiliate store Chef's World",
    ],
    tech: ["WordPress", "Elementor", "Quote forms", "Brand grid", "Responsive design"],
    links: [{ label: "View preview", url: "https://1337540.us12.myftpupload.com/", type: "preview" }],
    featured: true,
  },
  {
    slug: "jacquio-beach-club",
    title: "Jacquio Beach Club",
    client: "NEXT International",
    category: "wordpress",
    status: "staging",
    summary:
      "Caribbean-chic beach restaurant website at Crab Hill, Antigua — plus the full brand identity and logo.",
    highlights: [
      "Full website design: restaurant, beach day, water sports, beach bar & lounge, private events",
      "“Reserve a table” and “Reserve your spot” calls-to-action across the site",
      "Custom theme, typography, colors and reusable sections built with Kadence Blocks",
      "Responsive images, clean page structure and SEO-friendly metadata",
      "Designed the Jacquio Beach Club logo and brand identity",
    ],
    tech: ["WordPress", "Kadence Blocks", "Gutenberg", "PHP", "CSS3", "Logo design"],
    images: [
      { src: "/wordpress/jacquio-full.webp", kind: "page", alt: "Jacquio Beach Club full homepage" },
      { src: "/wordpress/jacquio-logo.webp", kind: "image", alt: "Jacquio Beach Club logo on sand" },
      { src: "/logos/jacquio-3.webp", kind: "image", alt: "Jacquio logo — whale mark" },
    ],
    featured: true,
  },

  // ───────────────────────── WEB & MOBILE ─────────────────────────
  {
    slug: "hr-recruitment-platform",
    title: "HR Recruitment & Customer Feedback Platform",
    category: "web",
    status: "live",
    summary:
      "A live HR ecosystem: public careers site, full HR dashboard and a React Native app — with QR-code restaurant feedback surveys.",
    highlights: [
      "Public careers site with job listings, online applications, general CV submissions and an FAQ fed from the dashboard",
      "Candidates track their application stage with their email and phone number",
      "HR dashboard: job posts, CV pipeline with custom hiring stages, contact inbox and Q&A publishing",
      "QR-code feedback module — each restaurant gets a unique code, customers answer a survey with no app needed",
      "Automated emails to HR and managers, analytics dashboards and exportable PDF reports",
      "JWT authentication and role-based access control",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "React Native", "Tailwind CSS", "JWT", "Vercel", "Railway"],
    images: [{ src: "/projects/hr-platform.webp", kind: "site" }],
    links: [
      { label: "Live demo", url: "https://restaurant-feedback-dashboard.vercel.app/", type: "live" },
      { label: "Web code", url: "https://github.com/Gesille/restaurant-feedback-dashboard", type: "github" },
      { label: "Mobile code", url: "https://github.com/Gesille/restaurant-feedback-frontend", type: "github" },
      { label: "Backend code", url: "https://github.com/Gesille/Customer-Services-backend", type: "github" },
    ],
    featured: true,
  },
  {
    slug: "retail-system",
    title: "Retail System — E-Commerce, Admin & POS",
    client: "Chef's World",
    category: "web",
    status: "live",
    summary:
      "A production retail system: online store, admin dashboard and cashier POS sharing one real-time data layer synced with Odoo ERP.",
    highlights: [
      "Storefront for 500+ products with live Odoo inventory and pricing, and Stripe checkout",
      "Custom Odoo sync layer keeps store, dashboard and POS consistent in real time",
      "Cashier POS: shifts, drawer reconciliation, barcode scanning, receipts and returns",
      "Admin analytics, revenue trends and automatic low-stock reports",
      "Automated emails and invoices; role-based access for cashiers, admins and customers",
      "Sole developer — architecture, integration and delivery",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Odoo API", "Stripe", "Redis", "Tailwind CSS"],
    images: [{ src: "/projects/retail-system.webp", kind: "site" }],
    links: [
      { label: "Live demo", url: "https://e-commerce-store-full-stack-oear.vercel.app/", type: "live" },
      { label: "Code", url: "https://github.com/Gesille/E-Commerce-Store-full-stack", type: "github" },
    ],
    featured: true,
  },
  {
    slug: "maintenance-management",
    title: "Maintenance Management App",
    category: "web",
    status: "building",
    summary:
      "Replaces paper maintenance forms with QR codes: staff scan a machine, submit a request, and managers track it to the invoice.",
    highlights: [
      "A unique QR code per machine — scanning opens a pre-filled maintenance request",
      "Work orders move through open → in progress → resolved",
      "Procurement module links parts and materials to each work order",
      "Dashboards for request volume, resolution time and recurring issues",
      "Automatic invoices for completed work; JWT-secured access",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "QR codes", "Tailwind CSS", "JWT"],
    images: [
      { src: "/maintenance/26.webp", kind: "image" },
      ...Array.from({ length: 10 }, (_, i) => ({
        src: `/maintenance/${String(i + 1).padStart(2, "0")}.webp`,
        kind: "site" as const,
      })),
      ...Array.from({ length: 15 }, (_, i) => ({
        src: `/maintenance/${String(i + 11).padStart(2, "0")}.webp`,
        kind: "phone" as const,
      })),
    ],
    links: [{ label: "GitHub", url: "https://github.com/Gesille", type: "github" }],
  },
  {
    slug: "smart-education",
    title: "AI Smart Education & AR Learning Platform",
    category: "web",
    summary:
      "Web and mobile learning platform with a digital library, course marketplace, AI-generated quizzes and an AR campus tour.",
    highlights: [
      "Digital library with AI book recommendations, an interactive reader with notes and highlights, and Stripe purchases",
      "Course marketplace with previews, reviews, discount codes and secure video streaming",
      "AI quiz engine: students pick topics and question types, get instant feedback and XP",
      "Dashboards for students, teachers and admins with analytics and AI content moderation",
      "Augmented-reality university tour built with Unity and Flutter",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Python", "Flask", "Flutter", "Unity (AR)", "Stripe"],
    images: [{ src: "/projects/smart-education.webp", kind: "site" }],
    links: [
      { label: "Web code", url: "https://github.com/Gesille/AI-Powered-Smart-Education-BackEnd-", type: "github" },
      { label: "Mobile code", url: "https://github.com/Gesille/AI-Powered-Smart-Education-flutter", type: "github" },
    ],
    featured: true,
  },
  {
    slug: "ai-image-editor",
    title: "AI Image Editing & Coloring Platform",
    category: "web",
    summary:
      "Browser-based photo editor with layers, masks and filters, plus trained AI models that colorize black-and-white images.",
    highlights: [
      "Layer-based editing with masks, blending modes and non-destructive changes",
      "AI coloring engine for realistic colorization and stylized rendering",
      "Crop, resize, shapes, brushes, text, filters, undo/redo and keyboard shortcuts",
      "Cloud project storage; heavy AI processing runs server-side",
    ],
    tech: ["ASP.NET Core", "React", "TypeScript", "SQL Server", "Python", "Keras", "TensorFlow", "Hangfire"],
    images: [{ src: "/projects/image-editor.webp", kind: "site" }],
    links: [
      { label: "Full-stack code", url: "https://github.com/Gesille/Image-Editing/tree/master", type: "github" },
      { label: "Backend code", url: "https://github.com/Gesille/Image-Editing/tree/main", type: "github" },
    ],
  },
  {
    slug: "bookstore-mvc",
    title: "BookStore Management System",
    category: "web",
    summary: "ASP.NET Core MVC app for managing books and authors, built with Entity Framework and the repository pattern.",
    highlights: [
      "Full CRUD for books (categories, pricing) and authors",
      "Entity Framework Core with a clean MVC + repository architecture",
      "Razor views for details, create, edit and delete pages",
    ],
    tech: ["C#", "ASP.NET Core MVC", "Entity Framework Core", "SQL Server", "Razor"],
    images: [{ src: "/projects/bookstore.webp", kind: "image" }],
    links: [{ label: "Code", url: "https://github.com/Gesille/MVC-Book-Store-Management", type: "github" }],
  },
  {
    slug: "coffee-shop",
    title: "Coffee Shop Website",
    category: "web",
    summary: "A responsive coffee-shop landing page with menu, cart interactions and smooth scrolling.",
    highlights: [
      "Menu with prices and images in a responsive Flexbox/Grid layout",
      "JavaScript cart and hover interactions",
      "Custom styling for a warm, cozy feel",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    images: [{ src: "/projects/coffee-shop.webp", kind: "site" }],
    links: [{ label: "Code", url: "https://github.com/Gesille/Coffee-Shop-", type: "github" }],
  },

  // ───────────────────────── DESKTOP ─────────────────────────
  {
    slug: "exam-system",
    title: "Student Examination System",
    category: "desktop",
    summary: "Java Swing desktop app for creating exams and letting students take them, backed by SQL Server.",
    highlights: [
      "Admin module for questions, exams and student records",
      "Student module with real-time answer submission",
      "Role-based access control",
    ],
    tech: ["Java", "Swing", "JDBC", "SQL Server"],
    images: [{ src: "/projects/exam-system.webp", kind: "image" }],
    links: [{ label: "Code", url: "https://github.com/Gesille/Student-Examination", type: "github" }],
  },

  // ───────────────────────── DESIGN ─────────────────────────
  {
    slug: "photo-editor-ui",
    title: "Photo Editor UI/UX Design",
    category: "design",
    summary: "A clean, user-centered photo editor interface and interactive prototype designed in Figma.",
    highlights: [
      "Minimal layout with organized toolbars and panels",
      "Prototyped flows for upload, filters, cropping and adjustments",
      "Designed for desktop and tablet",
    ],
    tech: ["Figma", "UI/UX", "Prototyping"],
    images: [{ src: "/projects/photo-editor-ui.webp", kind: "site" }],
    links: [{ label: "Files", url: "https://github.com/Gesille/Photo-Editor-UI-UX-Design", type: "github" }],
  },
];

// ── Helpers used across the site (counts are always correct) ──
export const wordpressProjects = projects.filter((p) => p.category === "wordpress");
export const appProjects = projects.filter((p) => p.category !== "wordpress");
export const featuredApps = projects.filter((p) => p.featured && p.category !== "wordpress");
export const allTech = Array.from(new Set(projects.flatMap((p) => p.tech)));

export function coverImage(p: Project): ProjectImage | null {
  if (p.images && p.images.length) return p.images[0];
  if (p.url) return { src: liveShot(p.url), kind: "page", alt: `${p.title} website` };
  return null;
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function neighbours(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}
