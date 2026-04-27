"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const FRAMES = [
  "/HeroCookie100%25.png",
  "/HeroCookie50%25.png",
  "/HeroCookie25%25.png",
  "/HeroCookie1%25.png",
];

const FRAME_DURATION = 320; // tiempo entre mordidas
const BITE_DURATION  = 140; // duración del movimiento de subida

export default function Loader() {
  const [frame, setFrame]   = useState(0);
  const [biting, setBiting] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let current = 0;

    const tick = () => {
      if (current >= FRAMES.length - 1) {
        setTimeout(() => setVisible(false), 300);
        return;
      }

      setBiting(true);

      setTimeout(() => {
        current += 1;
        setFrame(current);
        setBiting(false);
        setTimeout(tick, FRAME_DURATION);
      }, BITE_DURATION);
    };

    const initial = setTimeout(tick, FRAME_DURATION);
    return () => clearTimeout(initial);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            backgroundColor: "#b16934",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 48,
          }}
        >
          {/* Logo */}
          <motion.div
            className="nil-loader-logo-wrap"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <style>{`
              .nil-loader-logo { height: 80px; width: auto; object-fit: contain; }
              @media (min-width: 768px) { .nil-loader-logo { height: 160px; } }
              .nil-loader-cookie { width: 300px; height: 300px; }
              @media (min-width: 768px) { .nil-loader-cookie { width: 460px; height: 460px; margin-top: 80px; } }
              .nil-loader-logo-wrap { position: static; }
              @media (min-width: 768px) { .nil-loader-logo-wrap { position: absolute; top: 56px; } }
            `}</style>
            <Image
              src="/LogoBeige.png"
              alt="Made by NIL."
              width={500}
              height={170}
              className="nil-loader-logo"
              style={{ width: "auto", objectFit: "contain" }}
              priority
            />
          </motion.div>

          {/* Progress bar */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 4,
              backgroundColor: "rgba(255,255,255,0.2)",
            }}
          >
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2, ease: "linear" }}
              style={{ height: "100%", backgroundColor: "#ebd7c1", borderRadius: "0 2px 2px 0" }}
            />
          </div>

          {/* Cookie: contenedor con animación de mordida */}
          <motion.div
            className="nil-loader-cookie"
            style={{ position: "relative" }}
            animate={biting ? { y: -24, scale: 1.06 } : { y: 0, scale: 1 }}
            transition={
              biting
                ? { duration: BITE_DURATION / 1000, ease: "easeIn" }
                : { type: "spring", stiffness: 340, damping: 20 }
            }
          >
            {/* Apilamos todos los frames; solo el activo es opacity 1 */}
            {FRAMES.map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: i === 0 ? 1 : 0 }}
                animate={{ opacity: i === frame ? 1 : 0 }}
                transition={{ duration: 0.1, ease: "easeInOut" }}
                style={{ position: "absolute", inset: 0 }}
              >
                <Image
                  src={src}
                  alt="Cookie cargando"
                  fill
                  style={{ objectFit: "contain" }}
                  priority
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
