import { ImageResponse } from "next/og";
import { person } from "@/data/portfolio";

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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #05070d 0%, #0b111f 60%, #0a1526 100%)",
          color: "#f4f6fa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 16,
            border: "2px solid #22d3ee",
            color: "#22d3ee",
            fontSize: 30,
            fontWeight: 700,
            marginBottom: 40,
          }}
        >
          AL
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, letterSpacing: -1.5 }}>
          {person.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            color: "#22d3ee",
            marginTop: 16,
            fontWeight: 500,
          }}
        >
          {person.title}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: "#94a3b8",
            marginTop: 28,
            maxWidth: 880,
            lineHeight: 1.5,
          }}
        >
          {person.intro}
        </div>
      </div>
    ),
    { ...size },
  );
}
