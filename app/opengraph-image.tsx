import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Islam Limyè Ayiti";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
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
          background:
            "linear-gradient(135deg, #0B2E8A 0%, #082369 60%, #04153F 100%)",
          color: "white",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#D4A548",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
              color: "#04153F",
            }}
          >
            ☾
          </div>
          <div style={{ fontSize: 24, opacity: 0.85, fontWeight: 500 }}>
            Islam · Limyè Ayiti
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: 78,
              lineHeight: 1.05,
              fontWeight: 700,
              maxWidth: 900,
            }}
          >
            Byenvini sou chemen verite ak limyè.
          </div>
          <div
            style={{
              fontSize: 30,
              marginTop: 24,
              opacity: 0.8,
              maxWidth: 800,
            }}
          >
            Yon espas kalm pou aprann sou Izlam, an kreyòl, san presyon.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 20,
            opacity: 0.75,
          }}
        >
          <span style={{ display: "inline-block", width: 28, height: 3, background: "#0B2E8A" }} />
          <span style={{ display: "inline-block", width: 28, height: 3, background: "#D61F2C" }} />
          <span style={{ marginLeft: 8 }}>Pou tout Ayisyen.</span>
        </div>
      </div>
    ),
    size,
  );
}
