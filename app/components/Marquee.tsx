"use client";

const WORDS = [
  "Artesanal",
  "Mochi",
  "Cookie",
  "Tierno",
  "Japonés",
  "Rellena",
  "Único",
  "Hecho a mano",
];

// Duplicamos para loop: el track tiene 2 sets idénticos.
// La animación mueve exactamente el ancho del primer set (= -50% del track total).
const TRACK = [...WORDS, ...WORDS];

export default function Marquee() {
  return (
    <div
      style={{
        backgroundColor: "#b16934",
        overflow: "hidden",
        padding: "20px 0",
      }}
    >
      <style>{`
        @keyframes nil-marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .nil-marquee-track {
          display: inline-flex;
          align-items: center;
          white-space: nowrap;
          animation: nil-marquee 24s linear infinite;
          will-change: transform;
        }
        .nil-marquee-word {
          display: inline-flex;
          align-items: center;
          font-family: "ivypresto-display", serif;
          font-style: italic;
          font-size: 26px;
          color: #ebd7c1;
          padding: 0 32px;
        }
        .nil-marquee-dot {
          font-size: 14px;
          color: #ebd7c1;
          opacity: 0.35;
        }
      `}</style>

      <div className="nil-marquee-track">
        {TRACK.map((word, i) => (
          <span key={i} className="nil-marquee-word">
            {word}
            <span className="nil-marquee-dot" style={{ marginLeft: 32 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
