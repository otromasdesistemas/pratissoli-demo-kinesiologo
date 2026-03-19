"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu } from "lucide-react";

const navLinks = [
  { label: "Especialidades", href: "#especialidades" },
  { label: "Para quién", href: "#para-quien" },
  { label: "Cómo trabajo", href: "#como-trabajo" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Turnos", href: "#turnos" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-300
          ${scrolled
            ? "bg-[var(--bg-dark)] border-b border-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.3)]"
            : "bg-transparent border-b border-transparent"
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <a
            href="#"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-baseline gap-2"
          >
            <span className="font-space font-bold text-xl tracking-[0.05em] uppercase text-white transition-colors duration-300">
              FERREYRA
            </span>
            <span className="text-[var(--green)] text-xl font-bold leading-none">·</span>
            <span className="font-dm font-light text-sm text-white/50 transition-colors duration-300">
              Kinesiología
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                className="font-dm text-[13px] text-white/70 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#turnos"
              onClick={(e) => { e.preventDefault(); handleLinkClick("#turnos"); }}
              className="
                hidden md:inline-flex items-center gap-1
                bg-[var(--green)] hover:bg-[var(--green-dark)]
                text-[var(--bg-dark)] font-space font-medium text-[13px]
                px-5 py-2.5 rounded-full
                transition-colors duration-200
              "
            >
              Sacar turno →
            </a>

            <button
              className="md:hidden p-1.5 text-white transition-colors duration-200"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-[var(--bg-dark)] flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-16">
              <div className="flex items-baseline gap-2">
                <span className="font-space font-bold text-xl tracking-[0.05em] uppercase text-white">FERREYRA</span>
                <span className="text-[var(--green)] text-xl font-bold">·</span>
                <span className="font-dm font-light text-sm text-white/50">Kinesiología</span>
              </div>
              <button onClick={() => setMenuOpen(false)} className="text-white/70 hover:text-white p-1.5 transition-colors" aria-label="Cerrar menú">
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                  className="font-space font-medium text-3xl text-white/80 hover:text-white transition-colors duration-200 py-3 text-center"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="px-6 pb-10">
              <a
                href="#turnos"
                onClick={(e) => { e.preventDefault(); handleLinkClick("#turnos"); }}
                className="w-full flex items-center justify-center gap-2 bg-[var(--green)] hover:bg-[var(--green-dark)] text-[var(--bg-dark)] font-space font-medium text-base py-4 rounded-full transition-colors duration-200"
              >
                Sacar turno →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
