"use client";

const footerLinks = [
  { label: "Especialidades", href: "#especialidades" },
  { label: "Para quién", href: "#para-quien" },
  { label: "Cómo trabajo", href: "#como-trabajo" },
  { label: "Turnos", href: "#turnos" },
];

function handleScroll(href: string) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--bg-dark)] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 mb-12">

          {/* Logo + tagline */}
          <div className="max-w-xs">
            <div className="flex items-baseline gap-2 mb-3">
              <span className="font-space font-bold text-xl tracking-[0.05em] uppercase text-white">
                FERREYRA
              </span>
              <span className="text-[var(--green)] text-xl font-bold">·</span>
              <span className="font-dm font-light text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                Kinesiología
              </span>
            </div>
            <p className="font-dm font-light text-[14px] leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
              Kinesiología deportiva y clínica en Palermo, Buenos Aires.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleScroll(link.href); }}
                className="font-dm text-[14px] transition-colors duration-200 hover:text-white"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="h-px mb-8" style={{ background: "rgba(255,255,255,0.08)" }} />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="font-dm font-light text-[12px] leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>
            © {year} Lic. Matías Ferreyra
            <span className="text-[var(--green)] mx-1">·</span>
            Mat. COLPROF CABA Nº 00000
            <span className="text-[var(--green)] mx-1">·</span>
            Buenos Aires, Argentina
          </p>
          <p className="font-dm font-light text-[12px]" style={{ color: "rgba(255,255,255,0.25)" }}>
            Diseño y desarrollo:{" "}
            <span style={{ color: "rgba(255,255,255,0.45)" }}>
              Pratissoli Studio
            </span>
          </p>
        </div>

      </div>
    </footer>
  );
}
