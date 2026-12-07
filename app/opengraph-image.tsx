import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { site } from "@/lib/site"

export const alt = site.title
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const fontDir = join(process.cwd(), "node_modules/geist/dist/fonts")

export default async function OpengraphImage() {
  const [sans, mono, portrait] = await Promise.all([
    readFile(join(fontDir, "geist-sans/Geist-SemiBold.ttf")),
    readFile(join(fontDir, "geist-mono/GeistMono-Regular.ttf")),
    readFile(join(process.cwd(), "public/me.jpg")),
  ])
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "72px 80px",
          backgroundColor: "#09090B",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(6,182,212,0.22), transparent 45%), radial-gradient(circle at 0% 100%, rgba(99,102,241,0.18), transparent 45%)",
          color: "#FAFAFA",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 720 }}>
          <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 24, color: "#06B6D4", letterSpacing: 2 }}>
            EDGAROPECH.DEV
          </div>
          <div style={{ display: "flex", fontSize: 96, letterSpacing: -4, lineHeight: 1, marginTop: 28 }}>Edgar Pech</div>
          <div style={{ display: "flex", fontSize: 40, color: "#A1A1AA", marginTop: 24, letterSpacing: -1 }}>
            Full-Stack & AI Software Engineer
          </div>
          <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 22, color: "#71717A", marginTop: 48 }}>
            Next.js · TypeScript · AI agents · Cancún, MX
          </div>
        </div>
        <img
          src={portraitSrc}
          width={300}
          height={300}
          style={{ borderRadius: 32, border: "2px solid #27272A", objectFit: "cover" }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: sans, weight: 600, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  )
}
