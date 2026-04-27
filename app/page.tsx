"use client";

import { useState, useCallback, useMemo } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import QuienesSomos from "./components/QuienesSomos";
import NuestrasCookies, { CookieItem } from "./components/NuestrasCookies";
import ArmaTuCaja from "./components/ArmaTuCaja";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import SmoothScroll from "./components/SmoothScroll";

const INITIAL_CANTIDADES: Record<string, number> = {
  chips: 0,
  sesamo1: 0,
  sesamo2: 0,
  pistacho: 0,
};

export default function Home() {
  const [cantidades, setCantidades] = useState(INITIAL_CANTIDADES);

  const totalUnidades = useMemo(
    () => Object.values(cantidades).reduce((a, b) => a + b, 0),
    [cantidades]
  );

  const handleAgregar = useCallback((cookie: CookieItem) => {
    setCantidades((prev) => ({
      ...prev,
      [cookie.id]: (prev[cookie.id] || 0) + 1,
    }));
  }, []);

  const handleChange = useCallback((id: string, delta: number) => {
    setCantidades((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  }, []);

  return (
    <main>
      <SmoothScroll />
      <CustomCursor />
      <ScrollProgress />
      <Loader />
      <Navbar totalUnidades={totalUnidades} />
      <Hero />
      <Marquee />
      <QuienesSomos />
      <NuestrasCookies onAgregar={handleAgregar} />
      <ArmaTuCaja cantidades={cantidades} onChange={handleChange} />
      <FAQ />
      <Footer />
    </main>
  );
}
