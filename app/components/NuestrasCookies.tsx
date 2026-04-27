"use client";

import Image from "next/image";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Crumb {
  id: number;
  x: number;
  y: number;
  angle: number;
  dist: number;
  size: number;
}

function useCrumbs() {
  const [crumbs, setCrumbs] = useState<Crumb[]>([]);

  const spawn = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const newCrumbs: Crumb[] = Array.from({ length: 10 }, (_, i) => ({
      id: Date.now() + i,
      x: cx,
      y: cy,
      angle: Math.random() * 360,
      dist: 40 + Math.random() * 60,
      size: 4 + Math.random() * 5,
    }));
    setCrumbs((prev) => [...prev, ...newCrumbs]);
    setTimeout(() => {
      setCrumbs((prev) => prev.filter((c) => !newCrumbs.find((nc) => nc.id === c.id)));
    }, 900);
  }, []);

  return { crumbs, spawn };
}

const COOKIES = [
  {
    id: "chips",
    imagen: "/CookieChips.png",
    nombre: "Cookie de Chips de Chocolate",
    descripcion:
      "Una masa suave y generosa con chips de chocolate, rellena de mochi neutro que le da una textura irresistible.",
  },
  {
    id: "sesamo1",
    imagen: "/CookieSesamoB.png",
    nombre: "Cookie de Sésamo Negro",
    descripcion:
      "Masa de sésamo negro con un sabor profundo e intenso. Rellena de mochi suave para una combinación sorprendente.",
  },
  {
    id: "sesamo2",
    imagen: "/CookieChocoBlanco.png",
    nombre: "Cookie de Miso y Chocolate Blanco",
    descripcion:
      "El equilibrio perfecto entre lo salado del miso y la dulzura del chocolate blanco. Rellena de mochi cremoso.",
  },
  {
    id: "pistacho",
    imagen: "/CookiePistacho.png",
    nombre: "Cookie de Pistacho y Chocolate Blanco",
    descripcion:
      "Masa con trozos de pistacho y chocolate blanco, con un relleno de mochi suave. Delicada y adictiva.",
  },
];

interface Props {
  onAgregar: (cookie: (typeof COOKIES)[number]) => void;
}

export default function NuestrasCookies({ onAgregar }: Props) {
  const { crumbs, spawn } = useCrumbs();

  const scrollToBox = () => {
    const el = document.getElementById("arma-tu-caja");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Partículas de migajas */}
      <AnimatePresence>
        {crumbs.map((c) => {
          const rad = (c.angle * Math.PI) / 180;
          const tx = Math.cos(rad) * c.dist;
          const ty = Math.sin(rad) * c.dist + 30;
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 1, x: c.x, y: c.y, scale: 1 }}
              animate={{ opacity: 0, x: c.x + tx, y: c.y + ty, scale: 0.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: c.size,
                height: c.size,
                borderRadius: "30%",
                backgroundColor: "#b16934",
                pointerEvents: "none",
                zIndex: 9000,
                translateX: "-50%",
                translateY: "-50%",
              }}
            />
          );
        })}
      </AnimatePresence>

      <section
        id="nuestras-cookies"
      style={{
        backgroundColor: "#ebd7c1",
        padding: "80px 24px",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            fontFamily: "var(--font-titulo)",
            fontStyle: "italic",
            fontSize: "clamp(36px, 4vw, 48px)",
            color: "#1a1a1a",
            textAlign: "center",
            marginBottom: 56,
          }}
        >
          Nuestras Cookies
        </motion.h2>

        <div
          style={{ display: "grid", gap: 24 }}
          className="grid-cols-1 md:grid-cols-2"
        >
          {COOKIES.map((cookie, i) => (
            <motion.div
              key={cookie.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              style={{
                backgroundColor: "#ffffff",
                borderRadius: 20,
                boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                cursor: "default",
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", height: 240 }}>
                <Image
                  src={cookie.imagen}
                  alt={cookie.nombre}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Content */}
              <div
                style={{
                  padding: "24px 24px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  flex: 1,
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-subtitulo)",
                    fontWeight: 800,
                    fontSize: 20,
                    color: "#1a1a1a",
                    lineHeight: 1.2,
                  }}
                >
                  {cookie.nombre}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-cuerpo)",
                    fontWeight: 500,
                    fontSize: 15,
                    color: "#989278",
                    lineHeight: 1.6,
                    flex: 1,
                  }}
                >
                  {cookie.descripcion}
                </p>
                <button
                  onClick={(e) => {
                    spawn(e);
                    onAgregar(cookie);
                    scrollToBox();
                  }}
                  style={{
                    backgroundColor: "#b16934",
                    color: "#ffffff",
                    borderRadius: 999,
                    padding: "12px 24px",
                    fontFamily: "var(--font-subtitulo)",
                    fontWeight: 800,
                    fontSize: 14,
                    border: "none",
                    cursor: "pointer",
                    marginTop: 8,
                    transition: "opacity 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.opacity = "0.85")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.opacity = "1")
                  }
                >
                  Agregar a mi box
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}

export { COOKIES };
export type CookieItem = (typeof COOKIES)[number];
