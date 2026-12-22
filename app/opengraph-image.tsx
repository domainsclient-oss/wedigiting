import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared link preview (Facebook, WhatsApp, LinkedIn, X...): the Wedigiting logo on the site's dark ground.
// As a file convention it applies to every page that does not set its own openGraph.images.
export const alt = "Wedigiting — Digital marketing & creative agency in Chennai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/images/wedigiting-logo-white.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 85% 15%, #3a1a08 0%, #0e0d0c 55%)",
          color: "#efeeea",
        }}
      >
        {/* Logo is 2736x432; keep its ratio. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={820} height={129} alt="" />
        <div style={{ marginTop: 56, fontSize: 34, letterSpacing: 6, textTransform: "uppercase", opacity: 0.7 }}>
          Digital marketing &amp; creative agency
        </div>
      </div>
    ),
    size,
  );
}
