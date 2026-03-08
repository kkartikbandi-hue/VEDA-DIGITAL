"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "The Lab", href: "#the-lab" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    
    // Smooth scroll to element
    const element = document.getElementById(href.replace("#", ""));
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Offset for header height
        behavior: "smooth"
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled || menuOpen
          ? "bg-black/95 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-4">
            <button
              className="text-white p-2 hover:text-[#CCFF00] transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Menu"
            >
              {menuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
            
            <Link 
              href="#home" 
              className="flex items-center"
              onClick={(e) => handleLinkClick(e, "#home")}
            >
              <Image
                src="/image_0.png"
                alt="Veda Digital Logo"
                width={180}
                height={50}
                className="h-10 w-auto"
                priority
              />
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:9226204544"
              className="flex items-center justify-center bg-[#CCFF00] hover:bg-[#b3ff00] text-black font-bold px-6 py-2.5 rounded-full transition-transform hover:scale-105 active:scale-95"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Flyout Menu */}
      <div 
        className={`absolute top-20 left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 flex flex-col items-center py-6 gap-6 transition-all duration-300 origin-top ${
          menuOpen ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0 pointer-events-none"
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={(e) => handleLinkClick(e, link.href)}
            className="text-2xl font-bold text-white hover:text-[#CCFF00] transition-colors font-space tracking-wide uppercase"
          >
            {link.name}
          </a>
        ))}
        <a
          href="tel:9226204544"
          className="bg-[#0066FF] text-white font-bold px-8 py-3 rounded-full mt-4 flex items-center gap-2 hover:bg-blue-600 transition-colors"
        >
          Direct Connect
        </a>
      </div>
    </header>
  );
}
