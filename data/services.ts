export type Service = {
  title: string;
  desc: string;
  icon: "wordpress" | "code" | "phone" | "palette" | "server" | "database" | "shapes" | "rocket";
  stack: string[];
};

export const services: Service[] = [
  {
    title: "WordPress Websites",
    desc: "Complete business and restaurant websites in WordPress — designed to your brand and easy for you to update.",
    icon: "wordpress",
    stack: ["WordPress", "Elementor", "Kadence Blocks", "WooCommerce", "Yoast SEO", "Google Analytics"],
  },
  {
    title: "Web Applications",
    desc: "Fast, responsive web apps and dashboards built with React, Next.js and modern tooling.",
    icon: "code",
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Mobile Apps",
    desc: "iOS and Android apps with smooth performance and a native feel.",
    icon: "phone",
    stack: ["Flutter", "React Native", "Dart"],
  },
  {
    title: "Backend & APIs",
    desc: "Secure REST APIs, authentication and databases that keep your data reliable.",
    icon: "server",
    stack: ["Node.js", "Express", "MongoDB", "SQL Server", "Firebase"],
  },
  {
    title: "Odoo Integration",
    desc: "Custom Odoo modules and real-time sync between Odoo, online stores and POS systems.",
    icon: "database",
    stack: ["Odoo ERP", "XML-RPC", "Stripe"],
  },
  {
    title: "UI/UX Design",
    desc: "Clear interfaces and user flows, prototyped in Figma before a line of code is written.",
    icon: "palette",
    stack: ["Figma", "Adobe XD", "Prototyping"],
  },
  {
    title: "Logo & Branding",
    desc: "Memorable logos and brand identities that work on screen and in print.",
    icon: "shapes",
    stack: ["Illustrator", "Photoshop", "Branding"],
  },
  {
    title: "Deployment & Hosting",
    desc: "Domains, hosting and deployment set up properly — from staging to a live launch.",
    icon: "rocket",
    stack: ["Vercel", "Railway", "GoDaddy", "AWS"],
  },
];

export const process = [
  { title: "Discover", desc: "We talk about your business, your customers and what the project needs to do." },
  { title: "Design", desc: "I plan the pages and screens and design a look that fits your brand." },
  { title: "Build on staging", desc: "I build it on a private preview link so you can review everything before launch." },
  { title: "Launch & support", desc: "We go live on your domain and I show you how to manage it yourself." },
];
