"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import GlassButton from "@/components/GlassButton";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#industries" },
  { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 max-w-[1440px] mx-auto w-full">
      <Link href="/" className="shrink-0">
        <Image src="/images/logo.svg" alt="Insightflix" width={141} height={28} />
      </Link>

      <div className="hidden lg:flex items-center gap-6 px-6 py-3 rounded-full border border-white/35 backdrop-blur-[15px] shadow-[inset_1.22px_1.13px_4.62px_0px_rgba(255,255,255,0.125),0px_0px_48px_-12px_rgba(255,255,255,0.149)] bg-white/[0.07]">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={`text-base leading-6 whitespace-nowrap font-[family-name:var(--font-satoshi)] font-medium ${
              link.label === "Home"
                ? "text-white border-b border-white pb-1 font-bold"
                : "text-text-muted hover:text-white transition-colors"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <GlassButton href="#contact">Contact Us</GlassButton>


      <button
        className="lg:hidden text-white p-2"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-dark/95 backdrop-blur-md p-6 flex flex-col gap-4 lg:hidden border-t border-white/10">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-text-muted hover:text-white text-lg font-medium font-[family-name:var(--font-satoshi)]"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
