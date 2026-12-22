import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared link preview (WhatsApp, Facebook, LinkedIn, X...): the Wedigiting logo on the site's dark ground.
// As a file convention it serves /opengraph-image; lib/site.ts `baseOpenGraph` points every page at it.
export const alt = "Wedigiting — Digital marketing & creative agency in Chennai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/*
 * WhatsApp often shows the preview as a small square on the left, cropped from the
 * centre of the image. So everything is stacked inside the centre 630×630 square:
 * the mark on top, the wordmark under it. Both are cropped from the one logo file
 * (2736×432): the mark is its left 432×432, the wordmark the lettering at x 600–2716, y 138–292.
 */
const LOGO_W = 2736;
const LOGO_H = 432;

function Crop({ src, x, y, scale, width, height }: { src: string; x: number; y: number; scale: number; width: number; height: number }) {
  return (
    <div style={{ display: "flex", position: "relative", width, height, overflow: "hidden" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={LOGO_W * scale}
        height={LOGO_H * scale}
        style={{ position: "absolute", left: -x * scale, top: -y * scale }}
      />
    </div>
  );
}

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/images/wedigiting-logo-white.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;

  const markScale = 280 / LOGO_H;
  const wordScale = 540 / (2716 - 600);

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
          background: "radial-gradient(circle at 50% 40%, #3a1a08 0%, #0e0d0c 60%)",
          color: "#efeeea",
        }}
      >
        <Crop src={src} x={0} y={0} scale={markScale} width={280} height={280} />
        <div style={{ display: "flex", marginTop: 44 }}>
          <Crop
            src={src}
            x={600}
            y={138}
            scale={wordScale}
            width={540}
            height={Math.round((292 - 138) * wordScale)}
          />
        </div>
        <div style={{ display: "flex", marginTop: 30, fontSize: 22, letterSpacing: 4, textTransform: "uppercase", opacity: 0.65 }}>
          Digital marketing &amp; creative agency
        </div>
      </div>
    ),
    size,
  );
}
