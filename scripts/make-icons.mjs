import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const source = "public/mega-dealers-logo.PNG";
const white = "#ffffff";

async function make(size, scale, output) {
  const logo = await sharp(source)
    .resize(Math.round(size * scale), Math.round(size * scale), {
      fit: "contain",
      background: { r: 255, g: 255, b: 255, alpha: 0 },
    })
    .toBuffer();

  await sharp({ create: { width: size, height: size, channels: 4, background: white } })
    .composite([{ input: logo }])
    .png()
    .toFile(output);
}

await mkdir("public/icons", { recursive: true });
await make(192, 0.85, "public/icons/icon-192.png");
await make(512, 0.85, "public/icons/icon-512.png");
await make(512, 0.65, "public/icons/maskable-512.png");
await make(180, 0.85, "src/app/apple-icon.png");