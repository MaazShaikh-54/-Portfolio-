// The preview card shown when the site link is shared (LinkedIn, WhatsApp, X, Slack...).
// Generated once at build time into a PNG: no cost for visitors.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const dynamic = "force-static";
export const alt = `${site.fullName}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BRAND = "#2ee66b";
const SUN = "#ffc531";
const INK = "#1d1d1b";

export default async function OpengraphImage() {
  // JPG original (the image library can't read WebP)
  const photo = await readFile(join(process.cwd(), "assets/images/hero-portrait.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px 80px",
          background: "#212121",
          backgroundImage: "radial-gradient(circle at 25% 20%, rgba(46,230,107,0.18), transparent 55%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        {/* Text */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ display: "flex", fontSize: 30, color: BRAND }}>Hi, I&apos;m</div>
          <div
            style={{
              display: "flex",
              fontSize: 80,
              fontWeight: 800,
              lineHeight: 1.05,
              marginTop: 8,
              backgroundImage: `linear-gradient(90deg, ${BRAND}, ${SUN})`,
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {site.fullName}
          </div>
          <div style={{ display: "flex", fontSize: 36, marginTop: 20, fontFamily: "monospace" }}>
            <span style={{ color: BRAND }}>&lt;</span>
            {site.role}
            <span style={{ color: BRAND }}>&nbsp;/&gt;</span>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 36 }}>
            {["React", "Next.js", "React Native", "Node.js"].map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: `2px solid ${BRAND}`,
                  color: BRAND,
                  fontSize: 24,
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", marginTop: 40, fontSize: 26, color: "rgba(255,255,255,0.6)" }}>
            {site.url.replace("https://", "")} · {site.location.city}, India
          </div>
        </div>

        {/* Photo on an ID-card style frame */}
        <div
          style={{
            display: "flex",
            padding: 14,
            background: "#f6f6f3",
            border: `4px solid ${INK}`,
            borderRadius: 28,
            boxShadow: `14px 14px 0 0 ${BRAND}`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
          <img src={photoSrc} alt="" width={300} height={380} style={{ objectFit: "cover", objectPosition: "top", borderRadius: 16 }} />
        </div>
      </div>
    ),
    size
  );
}
