"use client"
import { useState, type ReactNode, type ChangeEvent } from "react";
import { BiPhone } from "react-icons/bi";
import { HiOutlineMail } from "react-icons/hi";
import { IoLocationOutline, IoTimeOutline, IoChevronDown } from "react-icons/io5";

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
      className="peer w-full bg-gray-900/60 border border-gray-800 rounded-xl px-4 pt-6 pb-2 text-sm text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent transition-all"
    />
    <label
      htmlFor={name}
      className="absolute left-4 top-4 text-gray-500 text-sm transition-all duration-200
        peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-500
        peer-focus:top-2 peer-focus:text-xs peer-focus:text-[var(--primary-color)]
        peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
    >
      {label}
    </label>
  </div>
);

interface InfoRowProps {
  icon: ReactNode;
  iconBg: string;
  label: string;
  value: string;
}

const InfoRow = ({ icon, iconBg, label, value }: InfoRowProps) => (
  <div className="group flex items-center gap-4 py-4 border-b border-gray-800/80 hover:border-[var(--primary-color)]/60 transition-colors duration-300">
    <div
      className="p-3 rounded-full transition-transform duration-300 group-hover:scale-110 shrink-0"
      style={{ backgroundColor: iconBg }}
    >
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-gray-500 text-xs uppercase tracking-wider">{label}</p>
      <p className="font-semibold text-base text-white truncate">{value}</p>
    </div>
  </div>
);

export default function Contact() {
  const [message, setMessage] = useState("");
  const maxLen = 500;

  return (
    <section className="px-[6%] lg:px-[12%] py-24 lg:py-32 bg-[#0a0a0f] relative overflow-hidden">
      {/* ambient glow, subtle and off to the side so it doesn't fight the form */}
      <div className="pointer-events-none absolute -top-32 right-0 w-[36rem] h-[36rem] rounded-full bg-gradient-to-br from-purple-600/10 via-pink-600/10 to-orange-500/10 blur-[100px]" />

      <div className="relative max-w-6xl mx-auto">
        {/* eyebrow + status, sets up why the form matters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-[var(--primary-color)] uppercase">
              Get in touch
            </span>
            <h2 className="mt-3 text-4xl lg:text-6xl font-unbounded font-bold text-white leading-[1.1]">
              Let&apos;s build
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400">
                something great.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2 bg-gray-900/60 border border-gray-800 rounded-full px-4 py-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <span className="text-sm text-gray-300">Available for new projects</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8">
          {/* Form */}
          <div className="bg-gray-900/30 border border-gray-800/60 p-8 lg:p-10 rounded-3xl shadow-2xl backdrop-blur-md">
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FloatingInput label="First Name" name="firstName" />
                <FloatingInput label="Last Name" name="lastName" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FloatingInput label="Email Address" name="email" type="email" />
                <FloatingInput label="Phone Number" name="phone" type="tel" />
              </div>

              <div className="relative">
                <select
                  defaultValue=""
                  className="w-full bg-gray-900/60 border border-gray-800 rounded-xl px-4 py-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled className="text-gray-500">
                    Select a service
                  </option>
                  <option>Web Development (Front End, Back End)</option>
                  <option>UI/UX Design</option>
                  <option>Mobile Application</option>
                </select>
                <IoChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
              </div>

              <div className="relative">
                <textarea
                  rows={5}
                  maxLength={maxLen}
                  value={message}
                  onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setMessage(e.target.value)}
                  placeholder="Tell me about your project..."
                  className="w-full bg-gray-900/60 border border-gray-800 rounded-xl px-4 py-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent transition-all resize-none h-32"
                />
                <span className="absolute bottom-3 right-4 text-xs text-gray-600">
                  {message.length}/{maxLen}
                </span>
              </div>

              <button
                type="submit"
                className="w-full md:w-auto bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 hover:opacity-90 text-white px-8 py-3.5 mt-2 rounded-xl font-semibold transition-all duration-300 cursor-pointer shadow-lg shadow-pink-500/20"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className="flex flex-col justify-center">
            <div className="bg-gray-900/20 border border-gray-800/60 rounded-3xl p-8">
              <InfoRow
                icon={<BiPhone size={22} className="text-[var(--primary-color)]" />}
                iconBg="rgba(var(--primary-color-rgb, 168,85,247),0.12)"
                label="Phone (WhatsApp)"
                value="+1 (268) 778-5517"
              />
              <InfoRow
                icon={<HiOutlineMail size={22} className="text-blue-400" />}
                iconBg="rgba(59,130,246,0.12)"
                label="Email"
                value="gezelgeorges@gmail.com"
              />
              <InfoRow
                icon={<IoLocationOutline size={22} className="text-pink-400" />}
                iconBg="rgba(236,72,153,0.12)"
                label="Location"
                value="Antigua and Barbuda"
              />
              <div className="pt-4">
                <InfoRow
                  icon={<IoTimeOutline size={22} className="text-green-400" />}
                  iconBg="rgba(34,197,94,0.12)"
                  label="Working Hours"
                  value="Available 24/7"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}