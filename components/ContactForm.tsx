"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { profile, whatsappLink } from "@/data/profile";

const serviceOptions = [
  "WordPress website",
  "Web application",
  "Mobile app",
  "Odoo integration",
  "UI/UX design",
  "Logo & branding",
  "Something else",
];

const field =
  "w-full rounded-xl border border-line bg-paper px-4 py-3.5 text-sm text-ink placeholder:text-muted/70 outline-none transition focus:border-accent";

/** No server needed: the form opens the visitor's email app (or WhatsApp)
 *  with everything already filled in. */
export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const body = `Hi Giselle,\n\n${form.message}\n\nService: ${form.service || "—"}\nName: ${form.name}\nEmail: ${form.email}`;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `Project enquiry${form.service ? ` — ${form.service}` : ""} from ${form.name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6 sm:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-muted">Name</span>
          <input required className={field} value={form.name} onChange={(e) => set("name")(e.target.value)} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-muted">Email</span>
          <input
            required
            type="email"
            className={field}
            value={form.email}
            onChange={(e) => set("email")(e.target.value)}
            placeholder="you@company.com"
          />
        </label>
      </div>

      <div>
        <span className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-muted">What do you need?</span>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => set("service")(form.service === s ? "" : s)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                form.service === s ? "bg-accent text-paper" : "border border-line text-muted hover:text-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <label className="block">
        <span className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-muted">Message</span>
        <textarea
          required
          rows={5}
          maxLength={1000}
          className={`${field} resize-none`}
          value={form.message}
          onChange={(e) => set("message")(e.target.value)}
          placeholder="Tell me about your project, timeline and budget…"
        />
      </label>

      <div className="flex flex-wrap gap-3 pt-2">
        <button type="submit" className="btn-primary">
          <Send className="h-4 w-4" /> Send by email
        </button>
        <a
          href={whatsappLink(body)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
        >
          <FaWhatsapp className="h-4 w-4" /> Send on WhatsApp
        </a>
      </div>
      {sent && (
        <p className="text-sm text-sea">
          Your email app should open with the message ready — just press send. Nothing opened? Email me at{" "}
          {profile.email}.
        </p>
      )}
    </form>
  );
}
