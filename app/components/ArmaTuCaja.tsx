"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { COOKIES, CookieItem } from "./NuestrasCookies";

interface Props {
  cantidades: Record<string, number>;
  onChange: (id: string, delta: number) => void;
}

export default function ArmaTuCaja({ cantidades, onChange }: Props) {
  const totalUnidades = Object.values(cantidades).reduce((a, b) => a + b, 0);

  const cookiesSeleccionadas = COOKIES.filter((c) => cantidades[c.id] > 0);

  const handleWhatsApp = () => {
    if (totalUnidades === 0) return;

    const lista = cookiesSeleccionadas
      .map((c) => `• ${c.nombre} x${cantidades[c.id]}`)
      .join("\n");

    const mensaje = `Hola! Quiero hacer un pedido:\n${lista}\nTotal: ${totalUnidades} unidades`;
    const url = `https://wa.me/5491125094470?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  return (
    <section
      id="arma-tu-caja"
      style={{
        backgroundColor: "#ffffff",
        padding: "80px 24px",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <h2
            style={{
              fontFamily: "var(--font-titulo)",
              fontStyle: "italic",
              fontSize: "clamp(36px, 4vw, 48px)",
              color: "#b16934",
              marginBottom: 16,
            }}
          >
            Armá tu box
          </h2>
          <p
            style={{
              fontFamily: "var(--font-cuerpo)",
              fontWeight: 500,
              fontSize: 18,
              color: "#989278",
            }}
          >
            Elegí tus cookies favoritas y pedí por WhatsApp.
          </p>
        </motion.div>

        <div
          style={{
            display: "flex",
            gap: 40,
            alignItems: "flex-start",
          }}
          className="flex-col md:flex-row"
        >
          {/* Left: Selector */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}
          >
            {COOKIES.map((cookie) => (
              <div
                key={cookie.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  padding: "16px 20px",
                  borderRadius: 16,
                  border: "1.5px solid #f0e6d6",
                  backgroundColor:
                    cantidades[cookie.id] > 0
                      ? "rgba(177,105,52,0.04)"
                      : "#ffffff",
                  transition: "background 0.2s, border-color 0.2s",
                }}
              >
                {/* Circular image */}
                <div
                  style={{
                    position: "relative",
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    overflow: "hidden",
                    flexShrink: 0,
                    border: "2px solid #ebd7c1",
                  }}
                >
                  <Image
                    src={cookie.imagen}
                    alt={cookie.nombre}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="80px"
                  />
                </div>

                {/* Name */}
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      fontFamily: "var(--font-subtitulo)",
                      fontWeight: 800,
                      fontSize: 16,
                      color: "#1a1a1a",
                      lineHeight: 1.3,
                    }}
                  >
                    {cookie.nombre}
                  </p>
                </div>

                {/* Counter */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    flexShrink: 0,
                  }}
                >
                  <button
                    onClick={() => onChange(cookie.id, -1)}
                    disabled={!cantidades[cookie.id]}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      border: "2px solid #b16934",
                      backgroundColor: "transparent",
                      color: "#b16934",
                      fontSize: 20,
                      lineHeight: 1,
                      cursor: cantidades[cookie.id] ? "pointer" : "not-allowed",
                      opacity: cantidades[cookie.id] ? 1 : 0.3,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      transition: "background 0.15s, color 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      if (cantidades[cookie.id]) {
                        (e.currentTarget as HTMLElement).style.backgroundColor =
                          "#b16934";
                        (e.currentTarget as HTMLElement).style.color = "#fff";
                      }
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.backgroundColor =
                        "transparent";
                      (e.currentTarget as HTMLElement).style.color = "#b16934";
                    }}
                  >
                    −
                  </button>
                  <div
                    style={{
                      fontFamily: "var(--font-subtitulo)",
                      fontWeight: 800,
                      fontSize: 18,
                      color: "#1a1a1a",
                      minWidth: 24,
                      textAlign: "center",
                      overflow: "hidden",
                      height: 26,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={cantidades[cookie.id] || 0}
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 20, opacity: 0 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        style={{ display: "block" }}
                      >
                        {cantidades[cookie.id] || 0}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <button
                    onClick={() => onChange(cookie.id, 1)}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      border: "2px solid #b16934",
                      backgroundColor: "#b16934",
                      color: "#ffffff",
                      fontSize: 20,
                      lineHeight: 1,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      transition: "opacity 0.15s",
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.opacity = "0.8")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.opacity = "1")
                    }
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right: Sticky summary */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{
              width: "100%",
              maxWidth: 360,
              position: "sticky",
              top: 96,
              flexShrink: 0,
            }}
            className="w-full md:w-auto"
          >
            <div
              style={{
                backgroundColor: "#ebd7c1",
                borderRadius: 20,
                padding: 32,
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-titulo)",
                  fontStyle: "italic",
                  fontSize: 28,
                  color: "#1a1a1a",
                  marginBottom: 24,
                }}
              >
                Tu pedido
              </h3>

              {totalUnidades === 0 ? (
                <p
                  style={{
                    fontFamily: "var(--font-cuerpo)",
                    fontSize: 15,
                    color: "#989278",
                    marginBottom: 24,
                    fontStyle: "italic",
                  }}
                >
                  Todavía no agregaste cookies.
                </p>
              ) : (
                <div style={{ marginBottom: 24 }}>
                  {cookiesSeleccionadas.map((c) => (
                    <div
                      key={c.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "8px 0",
                        borderBottom: "1px solid rgba(0,0,0,0.06)",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-cuerpo)",
                          fontSize: 14,
                          color: "#1a1a1a",
                          flex: 1,
                          paddingRight: 12,
                        }}
                      >
                        {c.nombre}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-subtitulo)",
                          fontWeight: 800,
                          fontSize: 15,
                          color: "#b16934",
                        }}
                      >
                        x{cantidades[c.id]}
                      </span>
                    </div>
                  ))}

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: 16,
                      paddingTop: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-subtitulo)",
                        fontWeight: 800,
                        fontSize: 15,
                        color: "#1a1a1a",
                      }}
                    >
                      Total
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-subtitulo)",
                        fontWeight: 800,
                        fontSize: 15,
                        color: "#b16934",
                      }}
                    >
                      {totalUnidades} unidad{totalUnidades !== 1 ? "es" : ""}
                    </span>
                  </div>
                </div>
              )}

              <button
                onClick={handleWhatsApp}
                disabled={totalUnidades === 0}
                style={{
                  width: "100%",
                  backgroundColor: totalUnidades > 0 ? "#25D366" : "#aaa",
                  color: "#ffffff",
                  borderRadius: 999,
                  padding: "16px 24px",
                  fontFamily: "var(--font-subtitulo)",
                  fontWeight: 800,
                  fontSize: 16,
                  border: "none",
                  cursor: totalUnidades > 0 ? "pointer" : "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => {
                  if (totalUnidades > 0)
                    (e.currentTarget as HTMLElement).style.opacity = "0.88";
                }}
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.opacity = "1")
                }
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Pedir por WhatsApp
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
