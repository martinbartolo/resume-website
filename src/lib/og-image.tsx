import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

// Mirrors the light theme tokens in src/styles/globals.css.
const colors = {
  background: "hsl(40 20% 98%)",
  foreground: "hsl(200 25% 10%)",
  muted: "hsl(200 10% 40%)",
  border: "hsl(40 15% 88%)",
};

// Satori only ships a regular-weight fallback font, so load Inter (the site
// font) in the two weights the card uses.
async function loadInter(weight: 400 | 600) {
  return readFile(
    join(
      process.cwd(),
      `node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`,
    ),
  );
}

export async function renderOgImage({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  const [regular, semibold] = await Promise.all([
    loadInter(400),
    loadInter(600),
  ]);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: colors.background,
        color: colors.foreground,
        fontFamily: "Inter",
      }}
    >
      <div style={{ fontSize: 28, color: colors.muted }}>martinbartolo.com</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            fontSize: 76,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 34,
            color: colors.muted,
            lineHeight: 1.35,
            maxWidth: 900,
          }}
        >
          {subtitle}
        </div>
      </div>
      <div style={{ height: 2, width: "100%", background: colors.border }} />
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
