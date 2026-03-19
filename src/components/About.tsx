"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, MapPin } from "lucide-react";

const credentials = [
  { icon: GraduationCap, text: "Lic. en Kinesiología y Fisiatría — UBA, 2014" },
  { icon: Award, text: "Especialización en Kinesiología Deportiva — INEF, 2017" },
  { icon: Award, text: "Posgrado en Rehabilitación Post-quirúrgica — Fundación Favaloro, 2019" },
  { icon: MapPin, text: "Mat. COLPROF CABA Nº 00000" },
];

export default function About() {
  return (
    <section id="sobre-matias" className="bg-[var(--bg)] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left — photo placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            {/* Green left accent line */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--green)] rounded-full z-10" />

            {/* Profile photo */}
            <div
              className="ml-5 rounded-xl overflow-hidden"
              style={{ aspectRatio: "3/4" }}
            >
              <img
                src="/images/kinesiologo-perfil.jpg"
                alt="Lic. Matías Ferreyra — Kinesiólogo"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Floating badge */}
            <div className="
              absolute -bottom-5 -right-4
              bg-[var(--white)] rounded-xl px-5 py-4
              shadow-[0_8px_30px_rgba(0,0,0,0.10)]
              border border-[var(--border)]
            ">
              <p className="font-space font-bold text-[32px] text-[var(--green)] leading-none">10</p>
              <p className="font-dm font-light text-[12px] text-[var(--text-muted)] tracking-wide uppercase mt-0.5">
                años de experiencia
              </p>
            </div>
          </motion.div>

          {/* Right — bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          >
            <p className="font-dm text-[11px] text-[var(--green)] tracking-[0.2em] uppercase mb-5">
              SOBRE MATÍAS
            </p>

            <h2
              className="font-space font-bold text-[var(--text)] leading-[1.05] mb-6"
              style={{ fontSize: "clamp(30px, 4vw, 44px)" }}
            >
              Diez años devolviendo movimiento.
              <br />
              Y sigo aprendiendo.
            </h2>

            <div className="space-y-4 mb-8">
              <p className="font-dm font-light text-[16px] text-[var(--text-muted)] leading-relaxed">
                Soy Licenciado en Kinesiología y Fisiatría, egresado de la UBA en 2014.
                Me especialicé en kinesiología deportiva porque me apasiona ver cómo la gente
                vuelve a moverse después de una lesión que creía que la iba a dejar afuera para siempre.
              </p>
              <p className="font-dm font-light text-[16px] text-[var(--text-muted)] leading-relaxed">
                Trabajé con deportistas amateur, equipos de fútbol y pacientes post-quirúrgicos
                durante una década. Lo que más me diferencia es que en cada sesión te explico
                qué estoy haciendo y por qué — no te mando a casa con ejercicios genéricos
                de YouTube que no tienen nada que ver con tu caso.
              </p>
            </div>

            {/* Quote */}
            <blockquote className="border-l-[3px] border-[var(--green)] pl-5 py-1 mb-8">
              <p className="font-space font-medium text-[17px] text-[var(--text)] leading-snug italic">
                &ldquo;El dolor no es normal. Que te hayas acostumbrado no significa
                que tengas que quedarte así.&rdquo;
              </p>
            </blockquote>

            {/* Credentials */}
            <ul className="space-y-3">
              {credentials.map((c, i) => {
                const Icon = c.icon;
                return (
                  <li key={i} className="flex items-center gap-3">
                    <Icon size={15} className="text-[var(--green)] flex-shrink-0" strokeWidth={2} />
                    <span className="font-dm text-[13px] text-[var(--text-muted)]">{c.text}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
