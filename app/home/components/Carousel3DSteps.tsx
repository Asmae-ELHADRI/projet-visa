"use client";

import React, { useState, useRef, useEffect } from "react";
import { FileText, ShieldCheck, CheckCircle2 } from "lucide-react";

const cards = [
  {
    title: "Submit Application",
    description: [
      "Fill your application securely in minutes.",
      "Encrypted digital form for full privacy.",
      "Receive confirmation instantly via email.",
    ],
    icon: <FileText size={36} />,
    colorA: "#245a15",
    colorB: "#ffbf00",
  },
  {
    title: "Document Verification",
    description: [
      "Certified agents check all documents.",
      "Strict compliance and accuracy.",
      "Fast and reliable verification process.",
    ],
    icon: <ShieldCheck size={36} />,
    colorA: "#1f4e12",
    colorB: "#e6b700",
  },
  {
    title: "Receive Visa",
    description: [
      "Approved visa delivered digitally.",
      "Instant access to your email inbox.",
      "No waiting or physical paperwork.",
    ],
    icon: <CheckCircle2 size={36} />,
    colorA: "#2c6b1a",
    colorB: "#ffd233",
  },
];

export default function FuturisticCardsLiteNoTailwind() {
  const [hovered, setHovered] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const handleMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = (e.clientX - cx) / (rect.width / 2);
      const ny = (e.clientY - cy) / (rect.height / 2);
      container.style.setProperty("--nx", String(nx));
      container.style.setProperty("--ny", String(ny));
    };
    container.addEventListener("mousemove", handleMove);
    container.addEventListener("mouseleave", () => {
      container.style.setProperty("--nx", "0");
      container.style.setProperty("--ny", "0");
    });
    return () => {
      container.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.stage}>
        <div ref={containerRef} style={styles.row}>
          {cards.map((card, idx) => {
            const isActive = hovered === idx;
            const isDimmed = hovered !== null && hovered !== idx;

            const gradient = `linear-gradient(135deg, ${card.colorA}22 0%, ${card.colorB}15 100%)`;
            const neon = `0 10px 40px ${card.colorA}33`;

            const styleCard: React.CSSProperties = {
              ...styles.card,
              background: "rgba(255,255,255,0.72)",
              backgroundImage: gradient,
              boxShadow: isActive
                ? `${neon}, 0 6px 30px rgba(6,12,34,0.18)`
                : "0 6px 18px rgba(6,12,34,0.12)",
              transform: `translateZ(0)`,
              zIndex: isActive ? 30 : isDimmed ? 10 : 20,
              transition:
                "transform 300ms cubic-bezier(.2,.9,.2,1), box-shadow 300ms, filter 300ms, opacity 240ms",
              opacity: isDimmed ? 0.45 : 1,
              filter: isDimmed ? "blur(2px) saturate(80%)" : "none",
              scale: isActive ? 1.25 : isDimmed ? 0.86 : 1,
              position: "relative",
              overflow: "hidden",
            };

            return (
              <div
                key={idx}
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
                style={styleCard}
              >
                {/* Bordure animée */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    padding: 3,
                    borderRadius: 22,
                    background: `linear-gradient(270deg, ${card.colorA}, ${card.colorB}, ${card.colorA})`,
                    backgroundSize: "400% 400%",
                    animation: "gradientBorder 4s ease infinite",
                    zIndex: 1,
                    pointerEvents: "none",
                  }}
                >
                  <div
                    style={{
                      background: "rgba(255,255,255,0.72)",
                      borderRadius: 19,
                      width: "100%",
                      height: "100%",
                    }}
                  />
                </div>

                {/* contenu de la carte */}
                <div
                  style={{
                    ...styles.cardInner,
                    transform: `perspective(1000px) rotateX(calc(var(--ny, 0) * -10deg)) rotateY(calc(var(--nx, 0) * 10deg)) translateZ(20px) scale(${isActive ? 1.05 : 1})`,
                    transition: "transform 220ms cubic-bezier(.22,.9,.25,1)",
                  }}
                >
                  <div
                    style={{
                      ...styles.iconBox,
                      background: `linear-gradient(135deg, ${card.colorA}22, ${card.colorB}18)`,
                    }}
                  >
                    {card.icon}
                  </div>
                  <h3 style={styles.title}>{card.title}</h3>

                  {/* Description avec puces */}
                  {isActive && (
                    <ul
                      style={{
                        margin: 0,
                        paddingLeft: 18,
                        color: "rgba(7,32,49,0.78)",
                        fontSize: 14,
                        lineHeight: "1.5",
                      }}
                    >
                      {card.description.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  )}

                  <div style={{ flex: 1 }} />
                  <div style={styles.bottomRow}>
                    <div style={{ ...styles.dot, background: card.colorA }} />
                    <div style={{ ...styles.dot, background: card.colorB }} />
                    <div style={{ ...styles.dot, background: "#ffffff66" }} />
                    <div style={{ marginLeft: "auto", ...styles.cta }}>
                      Learn more →
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* animation gradient globale */}
      <style>{`
        :root { --nx: 0; --ny: 0; }
        .row { --nx:0; --ny:0; }

        @keyframes gradientBorder {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
}

const styles: { [k: string]: React.CSSProperties } = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(1200px 600px at 20% 10%, #FAFAFA, transparent 6%)," +
      "radial-gradient(1000px 500px at 80% 80%, #FAFAFA, transparent 8%)," +
      "linear-gradient(180deg, #FAFAFA 0%, #FAFAFA 50%, #FAFAFA 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "80px 20px",
  },
  stage: { width: "100%", maxWidth: 1200 },
  row: { display: "flex", gap: 28, justifyContent: "center", alignItems: "stretch" },
  card: {
    width: 320,
    height: 420,
    borderRadius: 22,
    display: "flex",
    flexDirection: "column",
    cursor: "pointer",
  },
  neonOutlineWrapper: { position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none" },
  outlineSvg: { width: "100%", height: "100%" },
  cardInner: { position: "relative", zIndex: 4, padding: 28, display: "flex", flexDirection: "column", gap: 12, height: "100%", boxSizing: "border-box" },
  iconBox: { width: 72, height: 72, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", color: "white", boxShadow: "0 8px 30px rgba(0,0,0,0.12)" },
  title: { margin: 0, fontSize: 20, fontWeight: 700, color: "#072031" },
  bottomRow: { display: "flex", alignItems: "center", gap: 8, marginTop: 8 },
  dot: { width: 10, height: 10, borderRadius: 999, opacity: 0.9 },
  cta: { color: "rgba(7,32,49,0.85)", fontWeight: 600, fontSize: 13 },
};
