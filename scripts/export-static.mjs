import { cp, mkdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";

// TanStack prerenders after Nitro has copied the initial client assets.
// Copy the completed client directory, including the new HTML, for FTP.
const source = resolve("dist/client");
const target = resolve(".output/public");
const pages = ["index.html", "about/index.html", "services/index.html", "gallery/index.html", "contact/index.html"];

for (const page of pages) {
  const html = await readFile(resolve(source, page), "utf8");
  if (!html.includes("<html") || !html.includes("<h1")) {
    throw new Error(`Static page was not fully rendered: ${page}`);
  }
}

await mkdir(target, { recursive: true });
await cp(source, target, { recursive: true });
console.log(`FTP website ready in .output/public (${pages.length} verified HTML pages).`);