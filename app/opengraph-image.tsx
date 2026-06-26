import { ImageResponse } from "next/og";
import { EVENT } from "@/lib/constants/event";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 52%, #edfdf5 100%)",
          color: "#111827",
          padding: 72,
          fontFamily: "Arial",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -120,
            width: 420,
            height: 420,
            borderRadius: 420,
            background: "rgba(239, 46, 50, 0.14)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -80,
            bottom: -80,
            width: 360,
            height: 360,
            borderRadius: 360,
            background: "rgba(0, 168, 89, 0.16)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, fontWeight: 800, color: "#ef2e32" }}>
          <div style={{ width: 14, height: 46, borderRadius: 999, background: "#ef2e32" }} />
          <span>India Battery International Show 2026</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 860 }}>
          <div style={{ fontSize: 72, lineHeight: 0.98, fontWeight: 900, letterSpacing: -2 }}>
            {"Powering India's Battery, Energy Storage & EV Technology Future"}
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.35, color: "#475569" }}>
            {`${EVENT.dates.display} | ${EVENT.venue.name}, Pune`}
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 22, fontWeight: 700 }}>
          <span style={{ padding: "12px 18px", borderRadius: 999, background: "#111827", color: "#ffffff" }}>B2B Exhibition</span>
          <span style={{ padding: "12px 18px", borderRadius: 999, background: "#00a859", color: "#ffffff" }}>Clean-Tech Platform</span>
        </div>
      </div>
    ),
    size
  );
}
