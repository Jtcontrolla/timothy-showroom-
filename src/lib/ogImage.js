import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

function Mark({ size = 96 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path d="M8 11H32M15 11V29M24 11V20H32V29H22" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="square" />
      <rect x="29.6" y="27" width="4.4" height="4.4" fill="#c8f135" />
    </svg>
  );
}

/** Shared Open Graph card: black canvas, grid, TS mark, eyebrow + title. */
export function renderOgImage({ eyebrow = "Timothy Showroom", title, footer = "Digital products · Short courses · Guides" }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#050505",
          backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Mark size={72} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 26, letterSpacing: 6, fontWeight: 700 }}>TIMOTHY</span>
              <span style={{ fontSize: 16, letterSpacing: 12, color: "#8f8f8f" }}>SHOWROOM</span>
            </div>
          </div>
          <span style={{ fontSize: 20, letterSpacing: 4, color: "#c8f135", textTransform: "uppercase" }}>{eyebrow}</span>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 40 ? 64 : 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 24, color: "#8f8f8f" }}>{footer}</div>
      </div>
    ),
    OG_SIZE
  );
}
