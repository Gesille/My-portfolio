"use client";

const ServicesData = [
  {
    id: "1",
    title: "Web Development",
    desc: "I create responsive, high-performance websites using React, Next.js, and modern web technologies, delivering exceptional user experiences.",
  },
  {
    id: "2",
    title: "UI/UX Design",
    desc: "I craft intuitive UI and seamless UX designs using Figma and Adobe XD, ensuring users enjoy a smooth and engaging digital experience.",
  },
  {
    id: "3",
    title: "Logo Design",
    desc: "I design unique and memorable logos that perfectly represent your brand across digital and print platforms.",
  },
  {
    id: "4",
    title: "Mobile Application",
    desc: "I build high-quality mobile apps for iOS and Android using Flutter and React Native, delivering smooth performance and excellent user experiences.",
  },
  {
    id: "5",
    title: "Cloud & Backend Integration",
    desc: "I develop robust backend systems and cloud integrations to ensure smooth functionality and data management.",
  },
  {
    id: "6",
    title: "Animation & Interactive Web Design",
    desc: "I create interactive and animated web experiences that captivate users and enhance engagement.",
  },
];

export default function Services() {
  return (
    <section className="px-[8%] lg:px-[16%] py-24 bg-black text-white">
      <h2 className="text-4xl lg:text-5xl font-unbounded font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-yellow-400 animate-fade-in">
        My Services
      </h2>

      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10`}>
        {ServicesData.map((service, index) => (
          <div
            key={service.id}
            className={`
              relative group bg-black/20 backdrop-blur-xl border border-white/10 rounded-3xl p-8 overflow-hidden
              shadow-[0_20px_50px_rgba(252,65,0,0.3)]
              hover:shadow-[0_30px_70px_rgba(252,65,0,0.6)]
              hover:scale-105 transition-all duration-500 cursor-pointer
            `}
          >
            {/* Number Overlay */}
            <span className="absolute text-gray-700/10 text-8xl font-bold top-5 right-5 select-none pointer-events-none">
              {service.id}
            </span>

            {/* Icon */}
            <div className={`text-[var(--primary-color)] text-5xl mb-4 group-hover:scale-110 group-hover:text-orange-500 transition-all duration-500`}>
              {index === 0 && <i className="ri-code-s-slash-line"></i>}
              {index === 1 && <i className="ri-palette-line"></i>}
              {index === 2 && <i className="ri-dribbble-line"></i>}
              {index === 3 && <i className="ri-smartphone-line"></i>}
              {index === 4 && <i className="ri-cloud-line"></i>}
              {index === 5 && <i className="ri-animation-line"></i>}
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold mb-4 group-hover:text-orange-500 transition-colors duration-500">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-gray-300 mb-6">{service.desc}</p>

            {/* Learn More Button */}
            <button className={`
              px-6 py-2 bg-gradient-to-r from-orange-500 to-yellow-400 rounded-full text-black font-semibold
              shadow-lg hover:scale-105 hover:shadow-[0_0_50px_rgba(252,65,0,0.8)] transition-all duration-300
            `}>
              Learn More
            </button>
          </div>
        ))}
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fade-in {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease forwards;
        }
      `}</style>
    </section>
  );
}
