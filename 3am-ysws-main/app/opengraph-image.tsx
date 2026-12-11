import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Hackmalayas, a Hack Club YSWS";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#faf4e8",
          color: "#2a2421",
          padding: 64,
          textAlign: "center",
          border: "14px solid #2a2421",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#2f5d50",
            fontWeight: 700,
            marginBottom: 16,
          }}
        >
          Hack Club YSWS · Nepal
        </div>
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            color: "#2a2421",
            letterSpacing: -3,
            lineHeight: 1,
          }}
        >
          Hackmalayas
        </div>
        <div
          style={{
            marginTop: 26,
            fontSize: 30,
            color: "#524740",
            maxWidth: 840,
            lineHeight: 1.35,
          }}
        >
          45 hours of snow & nature themed software or gamedev for a ticket to the Himalayas.
        </div>
      </div>
    ),
    size,
  );
}
