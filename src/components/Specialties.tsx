"use client";

import { motion } from "framer-motion";
import {
  Dumbbell,
  AlignCenter,
  Scissors,
  StretchHorizontal,
  Bandage,
  Home,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Specialty = {
  number: string;
  icon: LucideIcon;
  name: string;
  description: string;
};

const specialties: Specialty[] = [
  {
    number: "01",
    icon: Dumbbell,
    name: "Kinesiología deportiva",
    description: "Lesiones musculares, tendinitis, esguinces, recuperación post-competencia.",
  },
  {
    number: "02",
    icon: AlignCenter,
    name: "Columna y postura",
    description: "Lumbalgias, hernias de disco, cervicalgias, escoliosis funcional.",
  },
  {
    number: "03",
    icon: Scissors,
    name: "Recuperación post-quirúrgica",
    description: "Ligamento cruzado, menisco, hombro, cadera — protocolo personalizado.",
  },
  {
    number: "04",
    icon: StretchHorizontal,
    name: "Pilates terapéutico",
    description: "Fortalecimiento del core, corrección postural, movilidad articular.",
  },
  {
    number: "05",
    icon: Bandage,
    name: "Kinesiotaping",
    description: "Vendaje neuromuscular para soporte, drenaje y activación muscular.",
  },
  {
    number: "06",
    icon: Home,
    name: "Atención a domicilio",
    description: "Para quienes no pueden movilizarse — mismo nivel de atención en tu casa.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Specialties() {
  return (
    <section id="especialidades" className="bg-[var(--bg-2)] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14"
        >
          <p className="font-dm text-[11px] text-[var(--green)] tracking-[0.2em] uppercase mb-4">
            ESPECIALIDADES
          </p>
          <h2 className="font-space font-bold text-[var(--text)]" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
            Lo que tratamos.
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {specialties.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.number}
                variants={cardVariants}
                className="
                  group relative bg-[var(--white)] rounded-2xl
                  border border-[var(--border)]
                  transition-all duration-300 ease-out
                  hover:-translate-y-1
                  hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)]
                  cursor-default overflow-hidden
                "
              >
                {/* Visual header — dark gradient with centered icon */}
                <div
                  className="relative h-20 flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #0d2b1a, #1a3d25)" }}
                >
                  <span className="absolute right-4 bottom-1 font-space font-bold text-white/[0.07] text-5xl leading-none select-none">
                    {s.number}
                  </span>
                  <Icon size={32} color="white" strokeWidth={1.5} className="relative z-10" />
                </div>

                {/* Card body */}
                <div className="p-6">
                  <h3 className="font-space font-medium text-[19px] text-[var(--text)] mb-2 leading-snug">
                    {s.name}
                  </h3>
                  <p className="font-dm font-light text-[14px] text-[var(--text-muted)] leading-relaxed">
                    {s.description}
                  </p>
                </div>

                {/* Bottom green line — slides in on hover */}
                <div className="
                  absolute bottom-0 left-0 right-0 h-[3px]
                  bg-[var(--green)] scale-x-0 group-hover:scale-x-100
                  origin-left transition-transform duration-300
                " />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
