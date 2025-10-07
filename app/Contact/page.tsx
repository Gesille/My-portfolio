import { BiPhone } from "react-icons/bi";
import { HiOutlineMail } from "react-icons/hi";
import { IoLocationOutline,IoTimeOutline } from "react-icons/io5";

export default function Contact() {
  return (
    <div className="px-[8%] lg:px-[16%] py-32 flex justify-center items-start text-white bg-[#0f0f0f]">
      <div className="grid grid-cols-1 lg:grid-cols-[3fr_1fr] gap-12 w-full max-w-6xl">
        {/* العمود الأول - الفورم */}
        <div className="w-full">
          <div className="bg-gray-900/30 p-12 rounded-3xl shadow-2xl backdrop-blur-md w-full">
            <h2 className="text-4xl lg:text-5xl font-unbounded font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 break-words">
              Let&apos;s Work Together
            </h2>
            <p className="mt-4 text-gray-400 text-lg lg:text-xl">
              Reach out and let&apos;s create something amazing!
            </p>

            <form className="mt-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent transition"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent transition"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent transition"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent transition"
                />
              </div>

              <select className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent transition appearance-none">
                <option>Select a Service</option>
                <option>Web Development(FrontEnd,BackEnd)</option>
                <option>UI/UX Design</option>
                <option>Mobile Application</option>
              </select>

              <textarea
                rows={5}
                placeholder="Your Message"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent transition resize-none h-32"
              />

              <button
                type="submit"
                className="w-full md:w-auto bg-[var(--primary-color)] hover:bg-white hover:text-black text-white px-6 py-3 mt-4 rounded-lg font-semibold transition-all duration-300 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* العمود الثاني - Contact Info أصغر */}
       <div className="flex flex-col justify-center space-y-6 text-white w-full max-w-xs">
      {/* Phone */}
      <div className="flex items-center space-x-4 border-b border-gray-700 pb-4 hover:border-[var(--primary-color)] transition-all duration-300">
        <div className="bg-[var(--primary-color)]/10 p-3 rounded-full">
          <BiPhone size={26} className="text-[var(--primary-color)]" />
        </div>
        <div>
          <p className="text-gray-400 text-sm">Phone (WhatsApp)</p>
          <p className="font-semibold text-lg">+1 (268) 778-5517</p>
        </div>
      </div>

      {/* Email */}
      <div className="flex items-center space-x-4 border-b border-gray-700 pb-4 hover:border-[var(--primary-color)] transition-all duration-300">
        <div className="bg-blue-500/10 p-3 rounded-full">
          <HiOutlineMail size={26} className="text-blue-400" />
        </div>
        <div>
          <p className="text-gray-400 text-sm">Email</p>
          <p className="font-semibold text-lg">gezelgeorges@gmail.com</p>
        </div>
      </div>

      {/* Location */}
      <div className="flex items-center space-x-4 border-b border-gray-700 pb-4 hover:border-[var(--primary-color)] transition-all duration-300">
        <div className="bg-pink-500/10 p-3 rounded-full">
          <IoLocationOutline size={26} className="text-pink-400" />
        </div>
        <div>
          <p className="text-gray-400 text-sm">Location</p>
          <p className="font-semibold text-lg">Antigua and Barbuda</p>
        </div>
        
      </div>
         <div className="flex items-center space-x-4 border-b border-gray-700 pb-4 hover:border-[var(--primary-color)] transition-all duration-300">
        <div className="bg-green-500/10 p-3 rounded-full">
          <IoTimeOutline size={26} className="text-green-400" />
        </div>
        <div>
          <p className="text-gray-400 text-sm">Working Hours</p>
          <p className="font-semibold text-lg">Available 24/7</p>
        </div>
      </div>
    </div>
      </div>
    </div>
  );
}
