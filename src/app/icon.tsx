import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Generated favicon: first letter of the brand (lower-case "d") on the brand gradient. */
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
          borderRadius: 16,
          background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
          color: "white",
          fontSize: 40,
          fontWeight: 700,
        }}
      >
        {siteConfig.brand.charAt(0)}
      </div>
    ),
    size,
  );
}
