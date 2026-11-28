import { ImageResponse } from "next/og";

export const alt = "Marmoraria Parogi — mármores e granitos em Jaguariúna - SP";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#121413", color: "#f1eee8", padding: 72, flexDirection: "column", justifyContent: "space-between", fontFamily: "serif" }}>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 8, textTransform: "uppercase", color: "#c7ae8d" }}>Marmoraria Parogi · Jaguariúna — SP</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, lineHeight: 0.95 }}>
          <span>A natureza</span>
          <span>em sua forma</span>
          <span style={{ fontStyle: "italic", color: "#c7ae8d" }}>mais sofisticada.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "rgba(241,238,232,.7)" }}>Mármores e granitos sob medida</div>
      </div>
    ),
    size,
  );
}
