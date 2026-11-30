import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";

function toDataUrl(relativePath: string, mime: string) {
  const filePath = path.join(process.cwd(), "public", relativePath);
  const buffer = fs.readFileSync(filePath);
  return `data:${mime};base64,${buffer.toString("base64")}`;
}

async function resolveVisualSrc(visualUrlParam: string | null) {
  if (
    visualUrlParam &&
    (visualUrlParam.startsWith(
      "https://raw.githubusercontent.com/vishnunama/kelvurnux/"
    ) ||
      visualUrlParam.startsWith("https://kvaornux.com/assets/"))
  ) {
    try {
      const res = await fetch(visualUrlParam);
      if (res.ok) {
        const contentType = res.headers.get("content-type") || "image/png";
        const arrayBuffer = await res.arrayBuffer();
        const base64 = Buffer.from(arrayBuffer).toString("base64");
        return `data:${contentType};base64,${base64}`;
      }
    } catch {
      // Fallback to local asset below
    }
  }
  return toDataUrl("assets/features-img.jpg", "image/jpeg");
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const title =
    searchParams.get("title")?.slice(0, 100) ||
    "White Label Casino Software & Solutions";
  const category =
    searchParams.get("category")?.slice(0, 40) || "Platform Solution";
  const subtitle =
    searchParams.get("subtitle")?.slice(0, 130) ||
    "Fast deployment • 150+ Game Providers • Full Branding";
  const visualUrlParam = searchParams.get("visualUrl");

  const logoSrc = toDataUrl("assets/kvaornux-logo.png", "image/png");
  const visualSrc = await resolveVisualSrc(visualUrlParam);

  const titleSize = title.length > 58 ? 40 : title.length > 38 ? 46 : 52;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "627px",
          display: "flex",
          backgroundColor: "#06080b",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(0, 235, 170, 0.28) 0%, rgba(6, 8, 11, 0) 45%), radial-gradient(circle at 85% 80%, rgba(0, 179, 128, 0.28) 0%, rgba(6, 8, 11, 0) 50%)",
          padding: "36px",
          fontFamily: "sans-serif",
          color: "#ffffff",
          position: "relative",
        }}
      >
        {/* Outer Glassmorphism Frame */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "stretch",
            borderRadius: "28px",
            border: "1.5px solid rgba(0, 235, 170, 0.38)",
            background:
              "linear-gradient(130deg, rgba(255, 255, 255, 0.08) 0%, rgba(0, 235, 170, 0.10) 35%, rgba(10, 14, 18, 0.90) 100%)",
            boxShadow:
              "0 24px 70px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.18)",
            padding: "40px 44px",
            gap: "36px",
          }}
        >
          {/* Left Column: Real Logo + Glass Content */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: "630px",
            }}
          >
            {/* Real Kvaornux Logo */}
            <div style={{ display: "flex", alignItems: "center" }}>
              <img
                src={logoSrc}
                width={230}
                height={58}
                style={{ objectFit: "contain", objectPosition: "left center" }}
              />
            </div>

            {/* Category + Headline + Subtitle */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignSelf: "flex-start",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 18px",
                  borderRadius: "9999px",
                  backgroundColor: "rgba(0, 235, 170, 0.14)",
                  border: "1px solid rgba(0, 235, 170, 0.45)",
                  color: "#00ebaa",
                  fontSize: "17px",
                  fontWeight: 700,
                }}
              >
                {category}
              </div>

              <div
                style={{
                  fontSize: `${titleSize}px`,
                  fontWeight: 800,
                  lineHeight: 1.14,
                  color: "#ffffff",
                  letterSpacing: "-0.6px",
                }}
              >
                {title}
              </div>

              <div
                style={{
                  display: "flex",
                  padding: "14px 18px",
                  borderRadius: "14px",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  fontSize: "19px",
                  lineHeight: 1.4,
                  color: "#cbd5e1",
                }}
              >
                {subtitle}
              </div>
            </div>

            {/* Footer */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: "16px",
                borderTop: "1px solid rgba(255, 255, 255, 0.12)",
              }}
            >
              <span
                style={{
                  fontSize: "19px",
                  fontWeight: 600,
                  color: "#94a3b8",
                }}
              >
                kvaornux.com
              </span>
              <div
                style={{
                  display: "flex",
                  padding: "10px 22px",
                  borderRadius: "9999px",
                  background: "linear-gradient(135deg, #00ebaa 0%, #00c48c 100%)",
                  color: "#090d12",
                  fontSize: "17px",
                  fontWeight: 800,
                }}
              >
                Explore Solution →
              </div>
            </div>
          </div>

          {/* Right Column: Framed 3D / AI Visual inside Glass Card */}
          <div
            style={{
              display: "flex",
              flex: 1,
              borderRadius: "22px",
              overflow: "hidden",
              border: "1px solid rgba(0, 235, 170, 0.3)",
              backgroundColor: "rgba(0, 0, 0, 0.45)",
              boxShadow: "0 16px 40px rgba(0, 235, 170, 0.16)",
            }}
          >
            <img
              src={visualSrc}
              width={430}
              height={475}
              style={{ objectFit: "cover", width: "100%", height: "100%" }}
            />
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 627,
    }
  );
}
