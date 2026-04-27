"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PREGUNTAS = [
  {
    pregunta: "¿Cómo hago mi pedido?",
    respuesta:
      "Armá tu box eligiendo las cookies que quieras y hacé click en Pedir por WhatsApp. Te vamos a contactar para coordinar los detalles.",
  },
  {
    pregunta: "¿Hacen envíos?",
    respuesta:
      "Por el momento hacemos envíos dentro de CABA y GBA. Consultanos por WhatsApp para confirmar tu zona.",
  },
  {
    pregunta: "¿Con cuánta anticipación debo pedir?",
    respuesta:
      "Recomendamos hacer el pedido con al menos 48 horas de anticipación para asegurarte tu caja.",
  },
  {
    pregunta: "¿Las cookies tienen fecha de vencimiento?",
    respuesta:
      "Las cookies se mantienen frescas por 3 días a temperatura ambiente o hasta 7 días en heladera.",
  },
  {
    pregunta: "¿Puedo pedir cookies sueltas o solo en caja?",
    respuesta:
      "Podés armar tu pedido con la cantidad que quieras, no hay mínimo por variedad.",
  },
];

export default function FAQ() {
  const [abierto, setAbierto] = useState<number | null>(null);

  return (
    <section
      id="faq"
      style={{
        backgroundColor: "#ebd7c1",
        padding: "80px 24px",
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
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
          Preguntas frecuentes
        </motion.h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {PREGUNTAS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
            >
              <div
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: 16,
                  overflow: "hidden",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                }}
              >
                <button
                  onClick={() => setAbierto(abierto === i ? null : i)}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "20px 24px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    gap: 16,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-subtitulo)",
                      fontWeight: 800,
                      fontSize: 16,
                      color: "#1a1a1a",
                      lineHeight: 1.3,
                    }}
                  >
                    {item.pregunta}
                  </span>
                  <motion.span
                    animate={{ rotate: abierto === i ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    style={{
                      fontSize: 24,
                      color: "#b16934",
                      flexShrink: 0,
                      lineHeight: 1,
                      fontWeight: 300,
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {abierto === i && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <p
                        style={{
                          fontFamily: "var(--font-cuerpo)",
                          fontWeight: 500,
                          fontSize: 15,
                          color: "#989278",
                          lineHeight: 1.7,
                          padding: "0 24px 20px",
                        }}
                      >
                        {item.respuesta}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
