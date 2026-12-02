import { readFile } from "node:fs/promises";
import path from "node:path";

export async function GET() {
  const htmlPath = path.join(
    process.cwd(),
    "public",
    "thmeme1",
    "myinvitations.io",
    "invitation",
    "shubh-aarambh",
    "index.html",
  );
  const html = await readFile(htmlPath);

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}
