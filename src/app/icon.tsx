import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

const ICON_PATH = join(process.cwd(), "public/brand/rent-a-editor-icon.png");

async function loadBrandIcon() {
  return readFile(ICON_PATH);
}

export default async function Icon() {
  const buffer = await loadBrandIcon();

  return new Response(buffer, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
