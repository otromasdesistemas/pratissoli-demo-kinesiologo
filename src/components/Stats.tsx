"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type Stat = {
  prefix?: string;
  value: number;
  suffix?: string;
  label: string;
};

const stats: Stat[] = [
  { prefix: "+", value: 500, label: "PACIENTES RECUPERADOS" },
  { value: 10, label: "AÑOS DE EXPERIENCIA" },
  { prefix: "+", value: 1200, label: "SESIONES POR AÑO" },
  { value: 4.9, suffix: "★", label: "CALIFICACIÓN PROMEDIO" },
];

function useCountUp(target: number, duration = 1500, active = false) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;

    const isDecimal = !Number.isInteger(target);
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [active, target, duration]);

  return count;
}

function StatItem({ stat, active, isLast }: { stat: Stat; active: boolean; isLast: boolean }) {
  const count = useCountUp(stat.value, 1500, active);
  const displayValue = Number.isInteger(stat.value)
    ? count.toLocaleString("es-AR")
    : count.toFixed(1);

  return (
    <div className={`
      flex-1 flex flex-col items-center justify-center py-12 px-6 text-center
      ${!isLast ? "border-r border-white/[0.08]" : ""}
    `}>
      <span
        className="font-space font-bold text-[var(--green)] leading-none mb-3 tabular-nums"
        style={{ fontSize: "clamp(48px, 5vw, 64px)" }}
      >
        {stat.prefix ?? ""}{displayValue}{stat.suffix ?? ""}
      </span>
      <span className="font-dm font-light text-[11px] text-white/50 tracking-[0.15em] uppercase">
        {stat.label}
      </span>
    </div>
  );
}

export default function Stats() {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[var(--bg-dark)] border-t-2 border-[var(--green)]">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-7xl mx-auto flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]"
      >
        {stats.map((stat, i) => (
          <StatItem
            key={i}
            stat={stat}
            active={active}
            isLast={i === stats.length - 1}
          />
        ))}
      </motion.div>
    </section>
  );
}
