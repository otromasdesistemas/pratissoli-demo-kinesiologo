"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Home } from "lucide-react";

const info = [
  {
    icon: MapPin,
    lines: ["Av. Santa Fe 3400, Piso 1, Of. 4", "Palermo, CABA"],
  },
  {
    icon: Phone,
    lines: ["+54 9 11 6789-0123"],
    href: "tel:+5491167890123",
  },
  {
    icon: Mail,
    lines: ["turnos@ferreyrakine.com.ar"],
    href: "mailto:turnos@ferreyrakine.com.ar",
  },
  {
    icon: Clock,
    lines: ["Lunes a viernes 8 a 20hs", "Sábados 9 a 13hs"],
  },
  {
    icon: Home,
    lines: ["Atención a domicilio:", "Palermo · Villa Crespo · Chacarita"],
  },
];

export default function Location() {
  return (
    <section id="ubicacion" className="bg-[var(--bg-2)] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">

          {/* Right — info (rendered first on mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col justify-center order-first lg:order-last"
          >
            <p className="font-dm text-[11px] text-[var(--green)] tracking-[0.2em] uppercase mb-4">
              DÓNDE ESTAMOS
            </p>
            <h2
              className="font-space font-bold text-[var(--text)] mb-10"
              style={{ fontSize: "clamp(28px, 4vw, 40px)" }}
            >
              Palermo, CABA.
              <br />
              <span className="text-[var(--text-muted)] font-light" style={{ fontSize: "0.75em" }}>
                Y también en tu casa.
              </span>
            </h2>

            <ul className="space-y-6">
              {info.map((item, i) => {
                const Icon = item.icon;
                const content = (
                  <li key={i} className="flex items-start gap-4 group">
                    <div className="
                      flex-shrink-0 w-9 h-9 rounded-lg
                      bg-[var(--green-light)]
                      flex items-center justify-center
                      mt-0.5
                    ">
                      <Icon size={16} className="text-[var(--green)]" strokeWidth={2} />
                    </div>
                    <div>
                      {item.lines.map((line, j) => (
                        <p
                          key={j}
                          className={`font-dm text-[15px] leading-relaxed ${
                            j === 0
                              ? "text-[var(--text)] font-normal"
                              : "text-[var(--text-muted)] font-light"
                          }`}
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </li>
                );

                if (item.href) {
                  return (
                    <a
                      key={i}
                      href={item.href}
                      className="block hover:opacity-75 transition-opacity duration-200"
                    >
                      <ul className="space-y-0">{content}</ul>
                    </a>
                  );
                }
                return content;
              })}
            </ul>

            {/* CTA inline */}
            <a
              href="https://wa.me/5491167890123"
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-10 inline-flex items-center gap-2
                bg-[var(--green)] hover:bg-[var(--green-dark)]
                text-[var(--bg-dark)] font-space font-medium text-[14px]
                px-6 py-3.5 rounded-full
                transition-colors duration-200
                self-start
              "
            >
              Sacar turno →
            </a>
          </motion.div>

          {/* Left — map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="rounded-2xl overflow-hidden min-h-[380px] lg:min-h-0 order-last lg:order-first"
            style={{ filter: "grayscale(80%) saturate(1.2)" }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.6!2d-58.4152!3d-34.5922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb5765b37d839%3A0x3a5f8ecf4e37a3e5!2sAv.%20Santa%20Fe%203400%2C%20C1425BHV%20CABA!5e0!3m2!1ses!2sar!4v1700000000000!5m2!1ses!2sar"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "380px", display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Consultorio Lic. Matías Ferreyra — Palermo, CABA"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
