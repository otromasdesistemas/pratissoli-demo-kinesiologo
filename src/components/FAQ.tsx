"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

const faqs: FAQItem[] = [
  {
    question: "¿Necesito derivación médica para venir?",
    answer:
      "No. Podés venir directamente sin orden médica. Si tenés estudios previos (resonancia, eco), traélos — ayudan, pero no son obligatorios.",
  },
  {
    question: "¿Cuántas sesiones voy a necesitar?",
    answer:
      "Depende del caso. En la primera consulta te doy una estimación realista, no te vendo sesiones de por vida.",
  },
  {
    question: "¿Atendés a domicilio?",
    answer:
      "Sí, en Palermo y zonas aledañas. Consultá disponibilidad por WhatsApp.",
  },
  {
    question: "¿Funciona el Pilates terapéutico para el dolor de espalda?",
    answer:
      "En la mayoría de los casos sí, especialmente cuando el problema es postural o de debilidad del core. Te lo digo después de evaluarte.",
  },
  {
    question: "¿Qué diferencia hay entre un kinesiólogo y un fisioterapeuta?",
    answer:
      "En Argentina son la misma carrera. El título es Licenciado en Kinesiología y Fisiatría. No hay diferencia legal ni técnica.",
  },
];

function FAQAccordion({ item, isOpen, onToggle }: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-[var(--border)]">
      <button
        onClick={onToggle}
        className="
          w-full flex items-center justify-between gap-6
          py-6 text-left
          group
        "
        aria-expanded={isOpen}
      >
        <span className="font-space font-medium text-[17px] text-[var(--text)] leading-snug group-hover:text-[var(--green)] transition-colors duration-200">
          {item.question}
        </span>
        <span className="
          flex-shrink-0 w-7 h-7 rounded-full
          border border-[var(--green)]
          flex items-center justify-center
          text-[var(--green)]
          transition-all duration-200
          group-hover:bg-[var(--green)] group-hover:text-[var(--bg-dark)]
        ">
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.span
                key="minus"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <Minus size={13} strokeWidth={2.5} />
              </motion.span>
            ) : (
              <motion.span
                key="plus"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <Plus size={13} strokeWidth={2.5} />
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="font-dm font-light text-[15px] text-[var(--text-muted)] leading-relaxed pb-6 max-w-2xl">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="bg-[var(--white)] py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12"
        >
          <h2
            className="font-space font-bold text-[var(--text)]"
            style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
          >
            Antes de tu primer turno.
          </h2>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        >
          {faqs.map((item, i) => (
            <FAQAccordion
              key={i}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => handleToggle(i)}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
