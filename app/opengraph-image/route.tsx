import { ImageResponse } from "next/og";
import { BrandLogo } from "@/components/brand-logo";
import { portfolio } from "@/lib/portfolio";

const size = { width: 1200, height: 630 };

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 74, background: "linear-gradient(135deg, #FFF9F5 40%, #F5DFDF)", color: "#292329", border: "2px solid #EAD6D6" }}>
      <div style={{ display: "flex", marginBottom: 38 }}><BrandLogo size={64} /></div>
      <div style={{ display: "flex", fontSize: 70, fontWeight: 700, letterSpacing: -3 }}>{portfolio.name}</div>
      <div style={{ display: "flex", color: "#A04D5B", fontSize: 30, marginTop: 12 }}>{portfolio.title} · {portfolio.location}</div>
      <div style={{ display: "flex", color: "#665B60", fontSize: 35, marginTop: 30 }}>{portfolio.headline}</div>
    </div>,
    size,
  );
}
