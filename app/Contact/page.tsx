"use client";
import { useState, type ReactNode, type ChangeEvent } from "react";
import { Bodoni_Moda } from "next/font/google";
import { BiPhone } from "react-icons/bi";
import { HiOutlineMail } from "react-icons/hi";
import { IoLocationOutline, IoTimeOutline, IoChevronDown } from "react-icons/io5";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic", "normal"],
  variable: "--font-bodoni",
});

interface FloatingInputProps {
  label: string;
  name: string;
  type?: string;
}

const FloatingInput = ({ label, type = "text", name }: FloatingInputProps) => (
  <div className="relative">
    <input
      type={type}
      name={name}
      id={name}
      placeholder=" "
      className="peer w-full bg-[#FAF7F2] border border-[#2B2521]/20 rounded-none px-4 pt-6 pb-2 text-sm text-[#2B2521] placeholder-transparent focus:outline-none focus:border-[#B0202C] transition-colors"
    />
    <label
      htmlFor={name}
      className="absolute left-4 top-4 text-[#8A7E6E] text-sm tracking-wide transition-all duration-200
        peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#8A7E6E]
        peer-focus:top-2 peer-focus:text-[10px] peer-focus:tracking-[0.15em] peer-focus:uppercase peer-focus:text-[#B0202C]
        peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[0.15em] peer-[:not(:placeholder-shown)]:uppercase"
    >
      {label}
    </label>
  </div>
);

interface InfoRowProps {
  icon: ReactNode;
  label: string;
  value: string;
}

const InfoRow = ({ icon, label, value }: InfoRowProps) => (
  <div className="group flex items-center gap-4 py-5 border-b border-[#B08D57]/25 last:border-none hover:border-[#B0202C]/50 transition-colors duration-300">
    <div className="w-11 h-11 flex items-center justify-center rounded-full border border-[#B08D57]/40 text-[#B0202C] shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#B0202C]">
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-[#8A7E6E] text-[10px] uppercase tracking-[0.25em]">{label}</p>
      <p className="font-medium text-base text-[#2B2521] truncate">{value}</p>
    </div>
  </div>
);

export default function Contact() {
  const [message, setMessage] = useState("");
  const maxLen = 500;

  return (
    <section className="px-[6%] lg:px-[12%] py-24 lg:py-32 bg-[#FAF7F2] relative overflow-hidden">
      <div className="relative max-w-6xl mx-auto">
        {/* eyebrow + status, sets up why the form matters */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-[11px] font-medium tracking-[0.4em] text-[#8A7E6E] uppercase">
              Get in touch
            </span>
            <h2
              className={`${bodoni.className} italic mt-4 text-4xl lg:text-6xl font-medium text-[#2B2521] leading-[1.05]`}
            >
              Let&apos;s build
              <br />
              <span className="text-[#B0202C]">something great.</span>
            </h2>
            <div className="w-16 h-[1.5px] bg-[#B0202C] mt-6" />
          </div>

          <div className="flex items-center gap-2 border border-[#B08D57]/30 rounded-full px-4 py-2 bg-[#F1ECE2]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B0202C] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B0202C]" />
            </span>
            <span className="text-xs tracking-wide text-[#4A4238]">Available for new projects</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8">
          {/* Form */}
          <div className="bg-[#F1ECE2]/50 border border-[#B08D57]/25 p-8 lg:p-10">
            <form className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FloatingInput label="First Name" name="firstName" />
                <FloatingInput label="Last Name" name="lastName" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FloatingInput label="Email Address" name="email" type="email" />
                <FloatingInput label="Phone Number" name="phone" type="tel" />
              </div>

              <div className="relative">
                <select
                  defaultValue=""
                  className="w-full bg-[#FAF7F2] border border-[#2B2521]/20 px-4 py-4 text-sm text-[#2B2521] focus:outline-none focus:border-[#B0202C] transition-colors appearance-none cursor-pointer"
                >
                  <option value="" disabled className="text-[#8A7E6E]">
                    Select a service
                  </option>
                  <option>Web Development (Front End, Back End)</option>
                  <option>UI/UX Design</option>
                  <option>Mobile Application</option>
                </select>
                <IoChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#8A7E6E]" />
              </div>

              <div className="relative">
                <textarea
                  rows={5}
                  maxLength={maxLen}
                  value={message}
                  onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setMessage(e.target.value)}
                  placeholder="Tell me about your project..."
                  className="w-full bg-[#FAF7F2] border border-[#2B2521]/20 px-4 py-4 text-sm text-[#2B2521] placeholder-[#8A7E6E] focus:outline-none focus:border-[#B0202C] transition-colors resize-none h-32"
                />
                <span className="absolute bottom-3 right-4 text-xs text-[#8A7E6E]">
                  {message.length}/{maxLen}
                </span>
              </div>

              <button
                type="submit"
                className="w-full md:w-auto bg-[#B0202C] hover:bg-[#8f1a23] text-[#FAF7F2] px-8 py-3.5 mt-2 text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-300 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className="flex flex-col justify-center">
            <div className="border border-[#B08D57]/25 p-8">
              <InfoRow
                icon={<BiPhone size={20} />}
                label="Phone (WhatsApp)"
                value="+1 (268) 778-5517"
              />
              <InfoRow
                icon={<HiOutlineMail size={20} />}
                label="Email"
                value="gezelgeorges@gmail.com"
              />
              <InfoRow
                icon={<IoLocationOutline size={20} />}
                label="Location"
                value="Antigua and Barbuda"
              />
              <InfoRow
                icon={<IoTimeOutline size={20} />}
                label="Working Hours"
                value="Available 24/7"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}