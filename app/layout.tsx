import type { Metadata } from "next";
import { Geist, Geist_Mono, Sora, Unbounded } from "next/font/google";
import "./globals.css";
import Nav from "./Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const sora =Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});
// 
export const metadata: Metadata = {
  title: "GisellePortfolio",
  description: "Personal Portfolio ",
};

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${unbounded.variable} ${sora.variable}`}
      >
        <Nav />
        {children}
      </body>
    </html>
  );
}
