"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  totalUnidades: number;
}

export default function Navbar({ totalUnidades }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);

    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);

    return () => {
      mq.removeEventListener("change", handler);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const NAV_LINKS = [
    { label: "Nuestras Cookies", id: "nuestras-cookies" },
    { label: "Armá tu box", id: "arma-tu-caja" },
    { label: "Contacto", id: "faq" },
  ];

  return (
    <nav
      style={{
        backgroundColor: isMobile ? "#ebd7c1" : "rgba(235,215,193,0.6)",
        backdropFilter: isMobile ? "none" : "blur(16px)",
        WebkitBackdropFilter: isMobile ? "none" : "blur(16px)",
        borderBottom: "1.5px solid #b16934",
        boxShadow: scrolled ? "0 2px 16px rgba(0,0,0,0.08)" : "none",
        transition: "box-shadow 0.3s ease",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 108,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Image
          src="/LogoNaranja.png"
          alt="Made by NIL."
          height={100}
          width={300}
          style={{ height: 100, width: "auto", objectFit: "contain" }}
          priority
        />

        {/* Desktop Links */}
        <div style={{ gap: 40, alignItems: "center" }} className="hidden md:flex">
          {NAV_LINKS.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              style={{
                fontFamily: "var(--font-titulo)",
                fontWeight: 500,
                fontSize: 18,
                color: hovered === id ? "#b16934" : "#1a1a1a",
                background: "none",
                border: "none",
                cursor: "pointer",
                transition: "color 0.2s",
              }}
              onMouseEnter={() => setHovered(id)}
              onMouseLeave={() => setHovered(null)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* CTA + badge (desktop) */}
        <div className="hidden md:flex" style={{ alignItems: "center", gap: 12 }}>
          <AnimatePresence>
            {totalUnidades > 0 && (
              <motion.button
                key="badge"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                onClick={() => scrollTo("arma-tu-caja")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  backgroundColor: "transparent",
                  border: "2px solid #b16934",
                  borderRadius: 999,
                  padding: "8px 16px",
                  cursor: "pointer",
                  color: "#b16934",
                  fontFamily: "var(--font-subtitulo)",
                  fontWeight: 800,
                  fontSize: 14,
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#b16934" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                <div style={{ overflow: "hidden", height: 18 }}>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={totalUnidades}
                      initial={{ y: -18 }}
                      animate={{ y: 0 }}
                      exit={{ y: 18 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      style={{ display: "block", lineHeight: "18px" }}
                    >
                      {totalUnidades}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </motion.button>
            )}
          </AnimatePresence>

          <button
            onClick={() => scrollTo("arma-tu-caja")}
            style={{
              backgroundColor: "#b16934",
              color: "#ffffff",
              borderRadius: 999,
              padding: "12px 28px",
              fontFamily: "var(--font-subtitulo)",
              fontWeight: 800,
              fontSize: 14,
              border: "none",
              cursor: "pointer",
              transition: "opacity 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = "0.85";
              (e.currentTarget as HTMLElement).style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = "1";
              (e.currentTarget as HTMLElement).style.transform = "scale(1)";
            }}
          >
            Pedí ahora
          </button>
        </div>

        {/* Mobile: badge + hamburger */}
        <div className="flex md:hidden" style={{ alignItems: "center", gap: 12 }}>
          <AnimatePresence>
            {totalUnidades > 0 && (
              <motion.button
                key="mobile-badge"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                onClick={() => scrollTo("arma-tu-caja")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  backgroundColor: "#b16934",
                  border: "none",
                  borderRadius: 999,
                  padding: "6px 12px",
                  cursor: "pointer",
                  color: "#fff",
                  fontFamily: "var(--font-subtitulo)",
                  fontWeight: 800,
                  fontSize: 13,
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                {totalUnidades}
              </motion.button>
            )}
          </AnimatePresence>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#1a1a1a",
              fontSize: 28,
              lineHeight: 1,
            }}
            aria-label="Menú"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: "rgba(235,215,193,0.92)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            padding: "16px 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            borderTop: "1px solid rgba(0,0,0,0.06)",
          }}
          className="md:hidden"
        >
          {NAV_LINKS.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              style={{
                fontFamily: "var(--font-titulo)",
                fontWeight: 500,
                fontSize: 18,
                color: "#1a1a1a",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("arma-tu-caja")}
            style={{
              backgroundColor: "#b16934",
              color: "#ffffff",
              borderRadius: 999,
              padding: "14px 28px",
              fontFamily: "var(--font-subtitulo)",
              fontWeight: 800,
              fontSize: 15,
              border: "none",
              cursor: "pointer",
              marginTop: 8,
            }}
          >
            Pedí ahora
          </button>
        </div>
      )}
    </nav>
  );
}
