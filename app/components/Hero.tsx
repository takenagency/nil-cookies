"use client";

import Image from "next/image";
import { useRef, Fragment } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TITLE = "Las primeras Mochi Cookies de Argentina.";
const WORDS = TITLE.split(" ");

// breakAfter: índice de palabra tras la cual forzar salto de línea (solo desktop)
function AnimatedTitle({ fontSize, breakAfter }: { fontSize: string; breakAfter?: number }) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        fontFamily: "var(--font-titulo)",
        fontStyle: "italic",
        fontSize,
        lineHeight: 1.25,
        color: "#1a1a1a",
        marginBottom: 24,
      }}
    >
      {WORDS.map((word, i) => (
        <Fragment key={i}>
          <span style={{ display: "inline-block", overflow: "hidden", marginRight: "0.25em", paddingBottom: "0.1em" }}>
            <motion.span
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.6,
                delay: 0.2 + i * 0.08,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              style={{ display: "inline-block" }}
            >
              {word}
            </motion.span>
          </span>
          {breakAfter === i && <br />}
        </Fragment>
      ))}
    </motion.h1>
  );
}

export default function Hero() {
  const imageRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 600], [0, 80]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} style={{ backgroundColor: "#ebd7c1", paddingTop: 108 }}>
      {/* ── MOBILE layout ── */}
      <div className="flex flex-col md:hidden">
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          style={{ position: "relative", width: "100%", height: "56vw", minHeight: 220, maxHeight: 360, overflow: "hidden" }}
        >
          <Image
            src="/cookies-top.png"
            alt="Mochi Cookies Made by NIL"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            priority
            sizes="100vw"
          />
        </motion.div>

        <div style={{ padding: "40px 24px 56px", display: "flex", flexDirection: "column", gap: 20 }}>
          <AnimatedTitle fontSize="clamp(34px, 8vw, 48px)" />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            style={{ fontFamily: "var(--font-cuerpo)", fontWeight: 500, fontSize: 16, color: "#989278", lineHeight: 1.7 }}
          >
            Cookies artesanales rellenas de mochi.<br />Una experiencia única en cada mordida.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            style={{ display: "flex", gap: 12, flexWrap: "wrap", paddingTop: 4 }}
          >
            <button
              onClick={() => scrollTo("arma-tu-caja")}
              style={{ backgroundColor: "#b16934", color: "#ffffff", borderRadius: 999, padding: "14px 32px", fontFamily: "var(--font-subtitulo)", fontWeight: 800, fontSize: 15, border: "none", cursor: "pointer", flex: 1, minWidth: 140 }}
            >
              Pedí ahora
            </button>
            <button
              onClick={() => scrollTo("nuestras-cookies")}
              style={{ backgroundColor: "transparent", color: "#b16934", borderRadius: 999, padding: "14px 32px", fontFamily: "var(--font-subtitulo)", fontWeight: 800, fontSize: 15, border: "2px solid #b16934", cursor: "pointer", flex: 1, minWidth: 140 }}
            >
              Ver cookies
            </button>
          </motion.div>
        </div>
      </div>

      {/* ── DESKTOP layout ── */}
      <div
        className="hidden md:flex"
        style={{ width: "100%", minHeight: "calc(100vh - 108px)", alignItems: "stretch" }}
      >
        {/* Left: Text */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px 64px", gap: 32 }}>
          <div>
            <AnimatedTitle fontSize="clamp(40px, 4.5vw, 64px)" breakAfter={2} />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              style={{ fontFamily: "var(--font-cuerpo)", fontWeight: 500, fontSize: 18, color: "#989278", lineHeight: 1.7, marginBottom: 40, maxWidth: 480 }}
            >
              Cookies artesanales rellenas de mochi.<br />Una experiencia única en cada mordida.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              style={{ display: "flex", gap: 16, flexWrap: "wrap" }}
            >
              <button
                onClick={() => scrollTo("arma-tu-caja")}
                style={{ backgroundColor: "#b16934", color: "#ffffff", borderRadius: 999, padding: "16px 40px", fontFamily: "var(--font-subtitulo)", fontWeight: 800, fontSize: 16, border: "none", cursor: "pointer", transition: "opacity 0.2s, transform 0.2s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.85"; (e.currentTarget as HTMLElement).style.transform = "scale(1.03)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
              >
                Pedí ahora
              </button>
              <button
                onClick={() => scrollTo("nuestras-cookies")}
                style={{ backgroundColor: "transparent", color: "#b16934", borderRadius: 999, padding: "16px 40px", fontFamily: "var(--font-subtitulo)", fontWeight: 800, fontSize: 16, border: "2px solid #b16934", cursor: "pointer", transition: "background 0.2s, color 0.2s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "#b16934"; (e.currentTarget as HTMLElement).style.color = "#ffffff"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"; (e.currentTarget as HTMLElement).style.color = "#b16934"; }}
              >
                Ver cookies
              </button>
            </motion.div>
          </div>
        </div>

        {/* Right: Parallax image */}
        <div ref={imageRef} style={{ flex: 1, position: "relative", minHeight: 500, overflow: "hidden" }}>
          <motion.div style={{ position: "absolute", inset: "-10% 0", y: imageY }}>
            <Image
              src="/hero-stack.png"
              alt="Mochi Cookies Made by NIL"
              fill
              style={{ objectFit: "cover" }}
              priority
              sizes="50vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
