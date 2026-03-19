"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    text: "Venía con una rotura de fibras hace 4 meses y no mejoraba. En 6 sesiones con Matías pude volver a correr. La diferencia es que te explica todo lo que hace.",
    name: "Rodrigo M.",
    case: "Runner amateur · lesión muscular",
  },
  {
    text: "Tenía contracturas en el cuello desde hacía un año. Me dijeron que era estrés y que iba a pasar. Matías me lo resolvió en 3 semanas.",
    name: "Valentina S.",
    case: "Cervicalgia crónica",
  },
  {
    text: "Post-operación de ligamento cruzado, vine con miedo de no volver a jugar al fútbol. Volví en 5 meses. El seguimiento fue impecable.",
    name: "Lucas P.",
    case: "Recuperación LCA",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const, delay: i * 0.12 },
  }),
};

export default function Testimonials() {
  return (
    <section id="testimonios" className="bg-[var(--bg-dark)] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14"
        >
          <h2 className="font-space font-bold text-white" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
            Lo que dice la gente.
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.04] overflow-hidden"
            >
              {/* Card header strip with quote icon */}
              <div
                className="relative h-16 flex items-center px-6"
                style={{ background: "linear-gradient(135deg, rgba(46,204,113,0.12), rgba(15,25,35,0.8))" }}
              >
                <span
                  className="font-space font-bold text-[var(--green)] leading-none select-none"
                  style={{ fontSize: "48px", opacity: 0.5, lineHeight: 1 }}
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                {/* Stars in header */}
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <span key={s} className="text-[var(--orange)] text-sm">★</span>
                  ))}
                </div>
              </div>

              {/* Card body */}
              <div className="flex flex-col flex-1 p-6 pt-5">
                <p className="font-dm font-light text-[15px] text-white/80 leading-relaxed flex-1 mb-6">
                  &ldquo;{t.text}&rdquo;
                </p>

                {/* Badge */}
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-space font-medium text-[13px] text-[var(--bg-dark)] bg-[var(--green-light)] px-3 py-1 rounded-full">
                    {t.name}
                  </span>
                  <span className="font-dm text-[12px] text-white/40">
                    {t.case}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
