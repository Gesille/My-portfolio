"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import profilePic from "@/public/me.jpg";
import Link from "next/link";
import { CountUp } from "countup.js";

export default function Header() {
  const statsData = [
    { value: 1, lable: "Years of\nExperience" },
    { value: 6, lable: "Projects\nCompleted" },
    { value: 31, lable: "Technologies\nMastered" },
    { value: 450, lable: "Code\nCommits" },
  ];

  const countRefs = useRef<(HTMLSpanElement | null)[]>([]);
  useEffect(() => {
    countRefs.current.forEach((el, index) => {
      if (el) {
        const countUp = new CountUp(el, statsData[index].value, {
          duration: 3,
          separator: ",",
        });
        if (!countUp.error) countUp.start();
        else console.log(countUp.error);
      }
    });
  });

  const auraRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const aura = auraRef.current;
    if (!aura) return;
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      aura.style.transform = `translate(-50%, -50%) rotate(${x * 15}deg) scale(${
        1 + y * 0.05
      })`;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <header className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black pt-[80px]">

      {/* Dynamic Background Blobs */}
      <div className="absolute top-0 left-0 w-[650px] h-[650px] bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 opacity-25 rounded-full blur-3xl animate-blob-slow -z-20"></div>
      <div className="absolute bottom-0 right-0 w-[750px] h-[750px] bg-gradient-to-tr from-green-400 via-yellow-300 to-pink-400 opacity-20 rounded-full blur-3xl animate-blob-slow -z-20"></div>

      {/* Main Content: النص + الصورة */}
      <div className="flex flex-col-reverse lg:flex-row items-center gap-20 w-full z-10 px-6 lg:px-20">
        {/* Text Section */}
        <div className="flex-1 text-center lg:text-left">
          <p className="text-lg mb-2 text-gray-400">
            Web Developer - Mobile Application
          </p>
          <h1 className="text-5xl lg:text-7xl font-unbounded font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 mb-4 animate-fade-in-left hover:animate-title-hover cursor-pointer transition-all duration-300">
            Hi, I&apos;m{" "}
            <span className="text-[var(--primary-color)]">Giselle</span>
          </h1>
          <p className="text-white/80 text-lg lg:text-xl mb-6 animate-fade-in-left delay-200 hover:text-white/100 hover:translate-y-[-4px] transition-all duration-300 cursor-pointer">
            I excel at crafting{" "}
            <span className="text-[var(--primary-color)] font-semibold">
              elegant digital experiences
            </span>{" "}
            and I am proficient In{" "}
            <span className="font-bold">
              various programming languages and technologies
            </span>
            .
          </p>

          <Link
            href="/cv/GISELLE%20GEORGES.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-[var(--primary-color)] to-pink-500 px-10 py-4 text-lg text-white font-semibold rounded-full shadow-xl hover:scale-110 hover:shadow-[0_0_100px_rgba(252,65,0,0.9)] transition-all duration-300 animate-fade-in-left delay-400 cursor-pointer"
          >
            <i className="bi bi-download me-2"></i>Download CV
          </Link>

          {/* Socials */}
          <div className="flex justify-center lg:justify-start items-center gap-6 mt-6">
            {[
              {
                href: "https://github.com/Gesille",
                icon: "ri-github-fill",
                colorFrom: "from-gray-800",
                colorTo: "to-gray-600",
              },
              {
                href: "https://www.linkedin.com/in/giselle-georges-1b7331224?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
                icon: "ri-linkedin-fill",
                colorFrom: "from-blue-500",
                colorTo: "to-blue-400",
              },
              {
                href: "https://www.instagram.com/neocraftedtech",
                icon: "ri-instagram-line",
                colorFrom: "from-pink-500",
                colorTo: "to-yellow-400",
              },
            ].map((item, index) => (
              <a
                key={index}
                href={item.href}
                className={`
                  relative w-12 h-12 flex justify-center items-center rounded-full 
                  bg-gradient-to-tr ${item.colorFrom} ${item.colorTo} 
                  shadow-lg shadow-[rgba(252,65,0,0.5)] 
                  transition-all duration-300 
                  hover:scale-110 hover:shadow-[0_0_25px_rgba(252,65,0,0.8)]
                `}
              >
                <i className={`${item.icon} text-white text-2xl`}></i>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 hover:opacity-30 blur-xl transition-opacity duration-300"></span>
              </a>
            ))}
          </div>
        </div>

        {/* Image Section */}
        <div className="flex-1 flex justify-center lg:justify-end relative z-10">
          <div className="relative w-96 h-96 lg:w-[520px] lg:h-[520px] rounded-[30%_70%_60%_40%] overflow-hidden shadow-[0_25px_60px_rgba(252,65,0,0.6)] transition-transform duration-700 hover:scale-105 ">
            {/* Interactive Neon Aura Glow */}
            <div
              ref={auraRef}
              className="absolute inset-0 z-0 w-full h-full rounded-[30%_70%_60%_40%] blur-3xl opacity-50 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 transition-transform duration-200"
            ></div>

            {/* Profile Image */}
            <Image
              src={profilePic}
              alt="Profile"
              className="w-full h-full object-cover relative z-10"
            />

            {/* Glass Overlay */}
            <div className="absolute inset-0 rounded-[30%_70%_60%_40%] bg-white/10 backdrop-blur-md"></div>
          </div>
        </div>
      </div>

{/* Full-width Professional Stats */}
<div className="flex justify-between w-full max-w-6xl mx-auto mt-24 px-6 lg:px-0 z-10">
  {statsData.map((item, index) => (
    <div key={index} className="flex flex-col items-center flex-1">
      {/* Icon */}
      <div className="text-[var(--primary-color)] text-4xl mb-2">
        {index === 0 && <i className="ri-user-fill"></i>}
        {index === 1 && <i className="ri-briefcase-fill"></i>}
        {index === 2 && <i className="ri-code-s-slash-line"></i>}
        {index === 3 && <i className="ri-rocket-line"></i>}
      </div>

      {/* Counter */}
      <span
        ref={(el) => {countRefs.current[index] = el}}
        className="text-4xl lg:text-5xl font-bold text-white"
      >
        0
      </span>

      {/* Label */}
      <span className="text-center text-gray-400 text-base lg:text-lg whitespace-pre-line mt-1">
        {item.lable}
      </span>
    </div>
  ))}
</div>




      <style jsx>{`
        @keyframes blob-slow {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(-25px, 15px) scale(1.05);
          }
          66% {
            transform: translate(25px, -15px) scale(0.95);
          }
        }
        .animate-blob-slow {
          animation: blob-slow 12s ease-in-out infinite;
        }

        @keyframes fade-in-left {
          0% {
            opacity: 0;
            transform: translateX(-40px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-fade-in-left {
          animation: fade-in-left 1s forwards;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-400 {
          animation-delay: 0.4s;
        }
        .delay-500 {
          animation-delay: 0.5s;
        }

        @keyframes title-hover {
          0% {
            text-shadow: 0 0 0px rgba(252, 65, 0, 0);
          }
          50% {
            text-shadow: 0 0 20px rgba(252, 65, 0, 0.7),
              0 0 40px rgba(252, 65, 0, 0.5);
          }
          100% {
            text-shadow: 0 0 0px rgba(252, 65, 0, 0);
          }
        }
        .animate-title-hover {
          animation: title-hover 1s infinite;
        }
      `}</style>
    </header>
  );
}
