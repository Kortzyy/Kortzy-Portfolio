// src/app/opengraph-image.tsx
// Share preview image (LinkedIn, Messenger, etc.), generated at build time.
import { ImageResponse } from "next/og";

export const alt = "Kurt Russel B. Zarate — Data Analyst · QA · Junior Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAFAF9",
          color: "#0A0A0A",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              background: "#0A0A0A",
              color: "#FAFAF9",
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              letterSpacing: 2,
            }}
          >
            KZ
          </div>
          <div style={{ fontSize: 26, color: "#52525B" }}>BSIT student · Portfolio</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -2, lineHeight: 1 }}>Kurt Russel B. Zarate</div>
          <div style={{ fontSize: 40, marginTop: 24, color: "#1D4ED8" }}>Data Analyst · QA · Junior Developer</div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #0A0A0A",
            paddingTop: 24,
            fontSize: 26,
            color: "#3F3F46",
          }}
        >
          <span>The National Teachers College · Manila</span>
          <span>Open to OJT and internship</span>
        </div>
      </div>
    ),
    size,
  );
}
