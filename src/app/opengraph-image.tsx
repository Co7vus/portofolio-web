import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.brand} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Auto-generated social share image (used by Facebook, LinkedIn, X, WhatsApp…). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #07070b 0%, #1e1145 60%, #0e3a4a 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#a78bfa", letterSpacing: 4, textTransform: "uppercase" }}>
          {siteConfig.role}
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 20, lineHeight: 1.05 }}>{siteConfig.brand}</div>
        <div style={{ fontSize: 34, marginTop: 28, color: "#c9c9d6", maxWidth: 950 }}>{siteConfig.tagline}</div>
      </div>
    ),
    size,
  );
}
