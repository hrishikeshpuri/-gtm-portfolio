import { ImageResponse } from "next/og";
import { portfolio } from "@/lib/portfolio";

const size = { width: 1200, height: 630 };

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 74, background: "linear-gradient(135deg, #080B10 40%, #16362b)", color: "#F5F5F5", border: "2px solid #26313D" }}>
      <div style={{ display: "flex", color: "#52E5AD", fontSize: 44, marginBottom: 38 }}>{portfolio.brand}</div>
      <div style={{ display: "flex", fontSize: 70, fontWeight: 700, letterSpacing: -3 }}>{portfolio.name}</div>
      <div style={{ display: "flex", color: "#52E5AD", fontSize: 30, marginTop: 12 }}>{portfolio.title} · {portfolio.location}</div>
      <div style={{ display: "flex", color: "#C4CBC7", fontSize: 35, marginTop: 30 }}>{portfolio.headline}</div>
    </div>,
    size,
  );
}
