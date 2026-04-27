"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    // Solo mostrar en dispositivos con mouse
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);

    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  if (isTouch) return null;

  return (
    <motion.div
      animate={{ x: pos.x - 7, y: pos.y - 7 }}
      transition={{ type: "spring", stiffness: 600, damping: 32, mass: 0.4 }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 14,
        height: 14,
        borderRadius: "50%",
        backgroundColor: "#b16934",
        pointerEvents: "none",
        zIndex: 99999,
        mixBlendMode: "multiply",
      }}
    />
  );
}
