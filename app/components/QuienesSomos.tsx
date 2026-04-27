"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function QuienesSomos() {
  return (
    <section
      style={{
        backgroundColor: "#ffffff",
        display: "flex",
        minHeight: 600,
      }}
    >
      {/* Left: Image */}
      <div
        style={{
          flex: 1,
          position: "relative",
          minHeight: 400,
        }}
        className="hidden md:block"
      >
        <Image
          src="/cookie-pull.png"
          alt="Cookie artesanal Made by NIL"
          fill
          style={{ objectFit: "cover" }}
          sizes="50vw"
        />
      </div>

      {/* Right: Text */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 64px",
        }}
        className="px-8 md:px-16"
      >
        <h2
          style={{
            fontFamily: "var(--font-titulo)",
            fontStyle: "italic",
            fontSize: "clamp(36px, 4vw, 48px)",
            color: "#b16934",
            marginBottom: 28,
            lineHeight: 1.1,
          }}
        >
          Made by NIL.
        </h2>
        <p
          style={{
            fontFamily: "var(--font-cuerpo)",
            fontWeight: 500,
            fontSize: 18,
            color: "#989278",
            lineHeight: 1.8,
            maxWidth: 520,
          }}
        >
          Combinamos la textura tierna del mochi japonés con la calidez de una
          cookie artesanal. Cada unidad es elaborada a mano, con ingredientes de
          calidad, para darte una experiencia que no encontrás en ningún otro
          lugar.
        </p>
      </motion.div>
    </section>
  );
}
