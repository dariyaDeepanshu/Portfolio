import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const runtime = "edge";
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#09090B",
          color: "#FAFAFA",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#5B8CFF",
            fontFamily: "monospace",
          }}
        >
          {site.name} · {site.role}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 24,
            fontSize: 60,
            fontWeight: 700,
            lineHeight: 1.15,
            maxWidth: 960,
          }}
        >
          {site.headline.map((line) => (
            <div key={line} style={{ display: "flex" }}>
              {line}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 26, color: "#A1A1AA" }}>
          MSc AI, University of Surrey
        </div>
      </div>
    ),
    { ...size }
  );
}
