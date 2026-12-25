"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Beranda", href: "/" },
  { name: "Paket Aqiqah", href: "/#paket" },
  { name: "Blog Edukasi", href: "/blog" },
  { name: "Kontak", href: "/kontak" },
];

const lightHeaderPaths = new Set([
  "/aqiqah-purwokerto", "/aqiqah-banyumas", "/aqiqah-purbalingga"
]);

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const pathname = usePathname()?.replace(/\/$/, "") || "/";
  const isLight = lightHeaderPaths.has(pathname);
  const isContact = pathname === "/kontak";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled 
          ? isLight 
            ? "bg-white/95 backdrop-blur-md py-3 border-b border-gray-100 shadow-md" // Header Putih saat scroll di hal. putih
            : "bg-primary/95 backdrop-blur-md py-3 border-b border-accent/20 shadow-xl"
          : isContact
            ? "bg-[#0f0e0a] py-6"
            : "bg-transparent py-6"
      )}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        
        {/* Logo Section */}
        <Link href="/" className="relative flex items-center gap-3 group">
          <div className="relative w-10 h-10 transition-transform group-hover:scale-110">
            <Image
              src="/images/logo-farhan.png"
              alt="Logo Farhan Aqiqah"
              fill
              className="object-contain"
              sizes="40px"
              loading="eager"
            />
          </div>
          <div className="flex flex-col">
            <span className={cn(
              "font-black text-lg leading-none tracking-tighter transition-colors",
              isLight ? "text-black" : "text-white" // Paksa hitam di hal. putih
            )}>
              FARHAN <span className="text-accent">AQIQAH</span>
            </span>
            <span className="text-[9px] text-accent/80 uppercase tracking-[0.4em] font-black">
              Premium Service
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-[11px] font-black uppercase tracking-[0.2em] transition-colors",
                isLight 
                  ? "text-black/80 hover:text-accent" 
                  : "text-white/70 hover:text-accent"
              )}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/62895324383400"
            className={cn(
              "flex items-center gap-2 px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-widest transition-all shadow-lg active:scale-95",
              isLight 
                ? "bg-black text-white hover:bg-accent hover:text-black" // Tombol Hitam di hal. putih
                : "bg-accent text-primary hover:bg-white"
            )}
          >
            <Phone size={14} strokeWidth={3} className="flex-shrink-0" />
            Konsultasi
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "md:hidden p-2 transition-colors",
            isLight ? "text-black" : "text-white"
          )}
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isOpen}
          aria-controls={isOpen ? "navigasi-mobile" : undefined}
        >
          {isOpen ? <X size={28} className="text-accent" /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="navigasi-mobile"
            aria-label="Navigasi seluler"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={cn(
              "absolute top-full left-0 w-full border-b px-6 py-10 md:hidden shadow-2xl",
              isLight 
                ? "bg-white border-gray-100" 
                : "bg-primary border-accent/20"
            )}
          >
            <div className="flex flex-col gap-6 text-center max-w-sm mx-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-black uppercase tracking-[0.3em] transition-colors",
                    isLight ? "text-black hover:text-accent" : "text-white hover:text-accent"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <hr className={isLight ? "border-gray-100" : "border-white/5"} />
              <a
                href="https://wa.me/62895324383400"
                className={cn(
                  "py-4 rounded-2xl font-black uppercase text-xs tracking-widest active:scale-95 transition-all shadow-md",
                  isLight ? "bg-black text-white" : "bg-accent text-primary"
                )}
              >
                Chat WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}