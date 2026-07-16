import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The card that shows when a funUI link is shared. Generated at build time.
export const alt = "funUI — the ui library for websites full of fun ideas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // process.cwd() is the project root; the mascot ships in /public
  const mascot = await readFile(
    join(process.cwd(), "public/landing/logo-spongebob.png"),
  );
  const mascotSrc = `data:image/png;base64,${mascot.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F5F1E8",
          padding: 72,
        }}
      >
        {/* the signature card: black hairline + hard offset shadow */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
            background: "#ffffff",
            border: "4px solid #000",
            borderRadius: 40,
            boxShadow: "16px 16px 0 0 #000",
            padding: "72px 88px",
          }}
        >
          {/* mascot + wordmark + version pill lockup */}
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mascotSrc} width={132} height={132} alt="" />
            <span style={{ fontSize: 108, fontWeight: 800, letterSpacing: -2 }}>
              funUI
            </span>
            <span
              style={{
                fontSize: 36,
                border: "3px solid #000",
                borderRadius: 999,
                padding: "8px 26px",
              }}
            >
              v 1.0.0
            </span>
          </div>

          <p
            style={{
              fontSize: 46,
              color: "#333333",
              textAlign: "center",
              maxWidth: 860,
              lineHeight: 1.25,
              margin: 0,
            }}
          >
            the ui library for websites full of fun ideas
          </p>
        </div>
      </div>
    ),
    { ...size },
  );
}
