import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const script = resolve("scripts/export-static.mjs");
const pages = ["index.html", "about/index.html", "services/index.html", "gallery/index.html", "contact/index.html"];

describe("FTP static export", () => {
  it("copies all five rendered pages and assets into .output/public", () => {
    const root = mkdtempSync(join(tmpdir(), "static-export-"));
    try {
      for (const page of [...pages, "assets/app.js", "images/photo1.jpg"]) {
        const file = join(root, "dist/client", page);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, page.endsWith(".html") ? "<html><body><h1>Page</h1></body></html>" : "export {};" );
      }
      execFileSync(process.execPath, [script], { cwd: root });
      for (const page of pages) expect(readFileSync(join(root, ".output/public", page), "utf8")).toContain("<h1>");
      expect(readFileSync(join(root, ".output/public/assets/app.js"), "utf8")).toBe("export {};");
      expect(readFileSync(join(root, ".output/public/images/photo1.jpg"), "utf8")).toBe("export {};");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("fails rather than exporting when a public page was not prerendered", () => {
    const root = mkdtempSync(join(tmpdir(), "static-export-"));
    try {
      mkdirSync(join(root, "dist/client"), { recursive: true });
      writeFileSync(join(root, "dist/client/index.html"), "<html><h1>Home</h1></html>");
      expect(() => execFileSync(process.execPath, [script], { cwd: root, stdio: "pipe" })).toThrow();
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});