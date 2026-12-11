import { ImageResponse } from "next/og";

export const alt = "Arihant Shete | Senior Manufacturing & NPD Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 120,
          background: "#0B0F14",
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#EAF0F6",
          padding: 48,
        }}
      >
        <div
          style={{
            fontWeight: 800,
            fontSize: 72,
            textAlign: "center",
          }}
        >
          Arihant Shete
        </div>
        <div
          style={{
            fontSize: 36,
            color: "#2DD4FF",
            marginTop: 24,
            textAlign: "center",
          }}
        >
          Senior Manufacturing &amp; NPD Engineer
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#FF6A13",
            marginTop: 16,
            textAlign: "center",
          }}
        >
          From the Shop Floor to the 13-Plant Network
        </div>
      </div>
    ),
    { ...size }
  );
}
