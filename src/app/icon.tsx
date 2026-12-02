import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Generated favicon: lower-case "d" in cream on charcoal, with a lavender dot. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 32,
          background: "#2f2f2f",
          color: "#f3f0ea",
          fontSize: 44,
          fontWeight: 700,
          fontFamily: "serif",
        }}
      >
        {siteConfig.brand.charAt(0)}
        <span style={{ color: "#a5a8ff", marginLeft: 1 }}>.</span>
      </div>
    ),
    size,
  );
}
