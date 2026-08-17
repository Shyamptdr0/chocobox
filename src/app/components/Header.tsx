"use client";

import { useState, useEffect } from "react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.pushState(null, "", "/");
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      history.pushState(null, "", `/${id}`);
    }
  };

  const navLinks = [
    { label: "Home", id: "top" },
    { label: "About", id: "about" },
    { label: "Products", id: "products" },
    { label: "Gifting", id: "gifting" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        scrolled
          ? "bg-brown-900/80 backdrop-blur-xl shadow-[0_1px_30px_rgba(0,0,0,0.15)]"
          : "bg-transparent"
      }`}
    >
      {/* Subtle gold accent line at top */}
      <div
        className={`absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/60 to-transparent transition-opacity duration-700 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <nav className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}>
          {/* Logo */}
          <a href="/" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); history.pushState(null, "", "/"); }} className="flex items-center gap-2.5 group relative">
            <span
              className="text-[2rem] tracking-tight text-cream transition-colors duration-300"
              style={{ fontFamily: "var(--font-logo)", fontWeight: 700 }}
            >
              Choco<span className="text-gold group-hover:text-gold-light transition-colors duration-300">Box</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href="#"
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="relative px-4 py-2 text-[13px] font-medium text-cream/70 hover:text-cream transition-colors duration-300 tracking-[0.08em] uppercase group cursor-pointer"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-4 right-4 h-[1px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="https://wa.me/917046380168?text=Hi%2C%20I%20would%20like%20to%20order%20chocolates"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-gold/15 border border-gold/30 text-gold px-5 py-2 text-[13px] font-medium tracking-wider uppercase rounded-full hover:bg-gold hover:text-brown-900 transition-all duration-400 hover:shadow-[0_0_20px_rgba(196,154,60,0.25)]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Order Now
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-[1.5px] bg-cream transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[7.5px]" : ""
              }`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-cream transition-all duration-300 ${
                menuOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-cream transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[7.5px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 bg-brown-900/95 backdrop-blur-xl border-t border-gold/10">
          <ul className="flex flex-col gap-1 pt-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href="#"
                  onClick={(e) => { scrollToSection(e, link.id); setMenuOpen(false); }}
                  className="block py-2.5 text-sm font-medium text-cream/70 hover:text-gold transition-colors tracking-wider uppercase cursor-pointer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="https://wa.me/917046380168?text=Hi%2C%20I%20would%20like%20to%20order%20chocolates"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 bg-gold text-brown-900 px-5 py-2.5 text-sm font-semibold tracking-wide rounded-full"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
