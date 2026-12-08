import { FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { SiWordpress } from "react-icons/si";
import { Code2, Database, Palette, Rocket, Server, Shapes, Smartphone } from "lucide-react";
import type { Service } from "@/data/services";

export function SocialIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "github":
      return <FaGithub className={className} />;
    case "linkedin":
      return <FaLinkedinIn className={className} />;
    case "instagram":
      return <FaInstagram className={className} />;
    case "whatsapp":
      return <FaWhatsapp className={className} />;
    default:
      return null;
  }
}

export function ServiceIcon({ name, className = "h-5 w-5" }: { name: Service["icon"]; className?: string }) {
  const props = { className, strokeWidth: 1.75 };
  switch (name) {
    case "wordpress":
      return <SiWordpress className={className} />;
    case "code":
      return <Code2 {...props} />;
    case "phone":
      return <Smartphone {...props} />;
    case "server":
      return <Server {...props} />;
    case "database":
      return <Database {...props} />;
    case "palette":
      return <Palette {...props} />;
    case "shapes":
      return <Shapes {...props} />;
    case "rocket":
      return <Rocket {...props} />;
  }
}

export { SiWordpress };
