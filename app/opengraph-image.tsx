import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.role}`;

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#1d4ed8",
              color: "#fff",
              fontSize: 26,
              fontWeight: 700,
              borderRadius: 12,
            }}
          >
            DD
          </div>
          <div style={{ fontSize: 26, color: "#475569", display: "flex" }}>
            {site.url.replace("https://", "")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 700,
              color: "#0f172a",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              display: "flex",
            }}
          >
            {`${site.name} — ${site.role}`}
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#475569",
              maxWidth: 900,
              lineHeight: 1.35,
              display: "flex",
            }}
          >
            {site.tagline}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "#1d4ed8" }}>
          {site.focusAreas.join("   ·   ")}
        </div>
      </div>
    ),
    { ...size }
  );
}
