import { readFile } from "node:fs/promises";
import path from "node:path";

export async function GET() {
  const htmlPath = path.join(
    process.cwd(),
    "public",
    "theme2",
    "myinvitations.io",
    "invitation",
    "royal-palace",
    "index.html",
  );
  const html = await readFile(htmlPath);

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}
