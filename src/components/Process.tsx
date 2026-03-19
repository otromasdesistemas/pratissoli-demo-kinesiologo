"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Activity, Target, Zap, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Primera consulta",
    description: "Entendés exactamente qué está pasando en tu cuerpo y cuánto tiempo lleva la recuperación.",
  },
  {
    number: "02",
    title: "Diagnóstico kinésico",
    description: "Tenés un plan personalizado, no un protocolo genérico de internet.",
  },
  {
    number: "03",
    title: "Tratamiento",
    description: "Cada sesión tiene un objetivo concreto — sabés para qué venís.",
  },
  {
    number: "04",
    title: "Alta y prevención",
    description: "Salís con herramientas para que no vuelva a pasar.",
  },
];

const bgIcons = [Activity, Target, Zap, CheckCircle];

export default function Process() {
  const lineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="como-trabajo" className="bg-[var(--bg-2)] py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6" ref={sectionRef}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16"
        >
          <h2 className="font-space font-bold text-[var(--text)]" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
            Simple desde el primer turno.
          </h2>
        </motion.div>

        {/* Background decorative icons */}
        <div className="relative">
          <div className="hidden lg:flex absolute inset-0 items-center justify-around pointer-events-none" aria-hidden="true">
            {bgIcons.map((Icon, i) => (
              <Icon key={i} size={120} className="text-[var(--green)]" style={{ opacity: 0.04 }} strokeWidth={1} />
            ))}
          </div>

          {/* Connecting line — desktop only */}
          <div
            className="hidden lg:block absolute top-[28px] left-[28px] right-[28px] h-px bg-[var(--border)]"
            aria-hidden="true"
          >
            <motion.div
              ref={lineRef}
              className="h-full bg-[var(--green)] origin-left"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1, ease: "easeInOut", delay: 0.3 }}
            />
          </div>

          {/* Steps grid */}
          <div className="grid lg:grid-cols-4 gap-10 lg:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.12 }}
                className="relative flex flex-col"
              >
                {/* Number square */}
                <div className="
                  w-14 h-14 flex-shrink-0
                  bg-[var(--green)] text-[var(--bg-dark)]
                  font-space font-bold text-[18px]
                  flex items-center justify-center
                  rounded-lg mb-6 relative z-10
                ">
                  {step.number}
                </div>

                <h3 className="font-space font-medium text-[18px] text-[var(--text)] mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="font-dm font-light text-[13px] text-[var(--text-muted)] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
