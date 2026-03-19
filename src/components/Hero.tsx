"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useRef } from "react";

const lineVariants: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      delay: 0.15 + i * 0.12,
    },
  }),
};

const headlineLines = ["Dejá de", "convivir", "con el dolor."];

export default function Hero() {
  const scrollLineRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[var(--bg-dark)]"
    >
      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Watermark "MOVIMIENTO" — cortado naturalmente por el borde derecho */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.06 }}
        transition={{ duration: 1.2, delay: 0.8 }}
        className="absolute font-space font-bold text-white select-none pointer-events-none hidden lg:block"
        style={{
          fontSize: "130px",
          right: "-2%",
          top: "50%",
          transform: "translateY(-50%) rotate(-90deg)",
          transformOrigin: "center center",
          letterSpacing: "0.05em",
          whiteSpace: "nowrap",
          lineHeight: 1,
        }}
        aria-hidden="true"
      >
        MOVIMIENTO
      </motion.div>

      {/* Content — 2 col on desktop */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">

          {/* Left — copy */}
          <div className="lg:max-w-[580px]">
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0 }}
              className="font-dm text-[11px] text-[var(--green)] tracking-[0.2em] uppercase mb-8"
            >
              KINESIOLOGÍA · PALERMO · CABA
            </motion.p>

            {/* Headline */}
            <h1
              className="font-space font-bold text-white leading-[0.95] mb-7"
              style={{ fontSize: "clamp(44px, 7vw, 72px)" }}
            >
              {headlineLines.map((line, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span
                    custom={i}
                    variants={lineVariants}
                    initial="hidden"
                    animate="visible"
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="font-dm font-light text-[17px] leading-relaxed mb-10"
              style={{ color: "rgba(255,255,255,0.6)", maxWidth: "520px" }}
            >
              Kinesiología deportiva y clínica en Palermo. Recuperación de lesiones,
              dolor de columna y post-quirúrgico. Turnos disponibles esta semana.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap items-center gap-4 mb-14"
            >
              <a
                href="#turnos"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#turnos")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="
                  inline-flex items-center gap-2
                  bg-[var(--green)] hover:bg-[var(--green-dark)]
                  text-[var(--bg-dark)] font-space font-medium
                  text-[15px] px-7 py-4 rounded-full
                  transition-colors duration-200 shadow-lg shadow-green-500/20
                "
              >
                Quiero un turno →
              </a>

              <a
                href="#especialidades"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#especialidades")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 text-white/80 hover:text-white font-dm text-[15px] transition-colors duration-200 group"
              >
                Ver especialidades
                <span className="inline-block group-hover:translate-x-1 transition-transform duration-200">→</span>
              </a>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              {[
                "⚡ +500 pacientes recuperados",
                "10 años de experiencia",
                "Atención a domicilio disponible",
              ].map((item, i) => (
                <span key={i} className="flex items-center gap-4">
                  {i > 0 && <span className="text-white/20 hidden sm:inline">·</span>}
                  <span className="font-dm text-[13px] text-white/50">{item}</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right — visual placeholder (desktop only) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden lg:block relative flex-shrink-0 w-72 xl:w-80"
          >
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                aspectRatio: "4/5",
                background: "linear-gradient(135deg, #1a2f1a 0%, #0d1f0d 50%, #1a2f2a 100%)",
              }}
            >
              {/* Grid pattern overlay */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(46,204,113,0.08) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(46,204,113,0.08) 1px, transparent 1px)
                  `,
                  backgroundSize: "32px 32px",
                }}
              />

              {/* Photo */}
              <img
                src="/images/male-physiotherapist.jpg"
                alt="Kinesiólogo en consultorio"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />

              {/* Badge — disponible */}
              <div className="absolute bottom-5 left-5">
                <span className="
                  inline-flex items-center gap-2
                  bg-[var(--green)] text-[var(--bg-dark)]
                  font-space font-medium text-[12px]
                  px-4 py-2 rounded-full
                  shadow-lg
                ">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--bg-dark)] animate-pulse" />
                  Disponible esta semana
                </span>
              </div>
            </div>

            {/* Decorative corner accent */}
            <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-[var(--green)] rounded-tr-lg opacity-60" />
            <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-[var(--green)] rounded-bl-lg opacity-60" />
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-6 z-10 hidden lg:flex flex-col items-center gap-3"
      >
        <div
          ref={scrollLineRef}
          className="relative w-px h-14 bg-white/10 overflow-hidden"
        >
          <div
            className="absolute w-full bg-[var(--green)]"
            style={{ height: "50%", animation: "scrollLine 2s ease-in-out infinite" }}
          />
        </div>
        <span
          className="font-dm text-[11px] text-[var(--green)] tracking-[0.2em] uppercase"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          SCROLLEÁ
        </span>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-[var(--green)]/20" />

      <style jsx>{`
        @keyframes scrollLine {
          0%   { top: -50%; }
          100% { top: 150%; }
        }
      `}</style>
    </section>
  );
}
