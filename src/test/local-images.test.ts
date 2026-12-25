import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { resolve, join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../../image-migration-manifest.json";

const root = resolve(import.meta.dirname, "../..");
function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? sourceFiles(path) : /\.(tsx?|css)$/.test(entry.name) ? [path] : [];
  });
}

describe("Imágenes portables para Vercel", () => {
  it("conserva todos los archivos recuperados, sus nombres exactos y bytes originales", () => {
    expect(manifest).toHaveLength(40);
    const filenames = readdirSync(join(root, "public/images"));
    for (const image of manifest) {
      expect(filenames).toContain(image.filename);
      expect(image.path).toBe(`/images/${image.filename}`);
      const bytes = readFileSync(join(root, "public/images", image.filename));
      expect(bytes.length).toBe(image.bytes);
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(image.sha256);
    }
  });

  it("no depende de recursos internos y todas las rutas locales usadas existen", () => {
    const images = new Set(manifest.map((image) => image.path));
    for (const path of sourceFiles(join(root, "src"))) {
      const source = readFileSync(path, "utf8");
      expect(source, path).not.toContain(["/__l5e", "/assets-v1/"].join(""));
      expect(source, path).not.toMatch(/import\s+.*from\s+["'][^"']+\.asset\.json["']/);
      for (const match of source.matchAll(/["'](\/images\/[^"']+\.(?:png|jpe?g|webp|svg|gif|avif))["']/g)) {
        expect(images.has(match[1] ?? ""), `${path}: ${match[1]}`).toBe(true);
      }
    }
    expect(readFileSync(join(root, "public/favicon.png")).length).toBeGreaterThan(0);
  });
});
