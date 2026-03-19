"use client";

import { motion } from "framer-motion";
import { Dumbbell, Activity, Stethoscope } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Profile = {
  icon: LucideIcon;
  gradient: string;
  title: string;
  description: string;
};

const profiles: Profile[] = [
  {
    icon: Dumbbell,
    gradient: "linear-gradient(135deg, #0d2b1a, rgba(46,204,113,0.25))",
    title: "El deportista que quiere volver a entrenar",
    description:
      "Runner, futbolero, crossfitero — te lesionaste y querés recuperarte bien, no a medias. Trabajamos con protocolo específico para que vuelvas al deporte sin miedo a recaer.",
  },
  {
    icon: Activity,
    gradient: "linear-gradient(135deg, #1a1a0d, rgba(243,156,18,0.25))",
    title: "El que convive con dolor hace meses",
    description:
      "Espalda, cuello, rodilla — ese dolor que aprendiste a ignorar pero que te limita todos los días. Tiene solución, y no siempre es una operación.",
  },
  {
    icon: Stethoscope,
    gradient: "linear-gradient(135deg, #0d1a2b, rgba(37,99,235,0.25))",
    title: "El que viene de una cirugía",
    description:
      "La operación es la mitad del camino. La kinesioterapia es la otra mitad. Acompañamos cada etapa de tu recuperación con protocolo específico según el procedimiento.",
  },
];

export default function ForWhom() {
  return (
    <section id="para-quien" className="bg-[var(--white)] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14"
        >
          <h2 className="font-space font-bold text-[var(--text)]" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
            ¿Quién viene a verme?
          </h2>
        </motion.div>

        <div className="divide-y divide-[var(--border)]">
          {profiles.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.15 }}
                className="group relative flex items-start gap-8 py-10 px-6 -mx-6 rounded-2xl cursor-default overflow-hidden"
              >
                {/* Hover sweep */}
                <div
                  className="absolute inset-0 bg-[var(--green-light)] translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-out rounded-2xl"
                  aria-hidden="true"
                />

                {/* Icon square */}
                <div className="relative flex-shrink-0">
                  <div
                    className="w-20 h-20 rounded-xl flex items-center justify-center"
                    style={{ background: p.gradient }}
                  >
                    <Icon size={36} className="text-[var(--green)]" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Text */}
                <div className="relative pt-1">
                  <h3 className="font-space font-medium text-[22px] text-[var(--text)] mb-2 leading-snug">
                    {p.title}
                  </h3>
                  <p className="font-dm font-light text-[15px] text-[var(--text-muted)] leading-relaxed max-w-2xl">
                    {p.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
