import { ImageResponse } from "next/og";

export const alt = "RELAY YARD procedural 3D rail-freight shunting yard";
export const size = { width: 1280, height: 640 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 72, background: "#0B1015", color: "#F2EEE6", fontFamily: "sans-serif" }}>
      <div style={{ fontSize: 42, color: "#F4B84A", marginBottom: 18 }}>RELAY YARD</div>
      <div style={{ fontSize: 86, fontWeight: 800, lineHeight: 1, maxWidth: 900 }}>Procedural night rail shunting.</div>
      <div style={{ fontSize: 34, color: "#A9C3D6", marginTop: 28 }}>Throw switches. Couple cars. Move cargo. Score the route.</div>
    </div>,
    size,
  );
}
