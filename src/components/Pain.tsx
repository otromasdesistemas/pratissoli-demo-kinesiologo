"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const symptoms = [
  "Dolor de espalda o cervicales que no cede",
  "Lesión deportiva (rodilla, tobillo, hombro)",
  "Recuperación post-operatoria",
  "Contracturas frecuentes o tensión muscular",
  "Dolor que empeora con el sedentarismo",
  "Limitación de movimiento en alguna articulación",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut" as const,
    },
  },
};

const leftVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Pain() {
  return (
    <section id="dolor" className="bg-[var(--white)] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — copy */}
          <motion.div
            variants={leftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <p className="font-dm text-[11px] text-[var(--green)] tracking-[0.2em] uppercase mb-5">
              ¿TE PASA ESTO?
            </p>

            <h2
              className="font-space font-bold text-[var(--text)] leading-[1.05] mb-6"
              style={{ fontSize: "clamp(36px, 5vw, 52px)" }}
            >
              El cuerpo avisa.
              <br />
              Hay que escucharlo.
            </h2>

            <p className="font-dm font-light text-[16px] text-[var(--text-muted)] leading-relaxed mb-8 max-w-md">
              Muchas personas esperan meses con dolor antes de consultar.
              Cuanto antes actuás, más rápida es la recuperación.
            </p>

            <a
              href="#turnos"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#turnos")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="
                inline-flex items-center gap-1
                font-dm text-[15px] text-[var(--green)]
                hover:gap-2 transition-all duration-200
                border-b border-[var(--green)] pb-0.5
              "
            >
              Consultá sin compromiso →
            </a>
          </motion.div>

          {/* Right — symptoms list */}
          <motion.ul
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-4"
          >
            {symptoms.map((symptom, i) => (
              <motion.li
                key={i}
                variants={itemVariants}
                className="flex items-center gap-4"
              >
                <span className="
                  flex-shrink-0 w-8 h-8 rounded-full
                  bg-[var(--green-light)]
                  flex items-center justify-center
                ">
                  <Check size={15} className="text-[var(--green)]" strokeWidth={2.5} />
                </span>
                <span className="font-dm text-[15px] text-[var(--text)]">
                  {symptom}
                </span>
              </motion.li>
            ))}
          </motion.ul>

        </div>
      </div>
    </section>
  );
}
