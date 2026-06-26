import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const ICON_PATH = join(process.cwd(), "public/brand/rent-a-editor-icon.png");

export default async function AppleIcon() {
  const buffer = await readFile(ICON_PATH);

  return new Response(buffer, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
