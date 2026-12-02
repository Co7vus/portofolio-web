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
          background: "#2f2f2f",
          color: "#f3f0ea",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 30, color: "#a5a8ff", fontStyle: "italic" }}>
          {siteConfig.role}
        </div>
        <div style={{ fontSize: 120, marginTop: 16, lineHeight: 1 }}>{siteConfig.brand}</div>
        <div style={{ width: 260, height: 4, marginTop: 28, background: "#a5a8ff", borderRadius: 4 }} />
        <div style={{ fontSize: 34, marginTop: 32, color: "#b5b1aa", maxWidth: 950, fontFamily: "sans-serif" }}>
          {siteConfig.tagline}
        </div>
      </div>
    ),
    size,
  );
}
