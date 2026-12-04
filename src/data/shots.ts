/**
 * Real screenshots made by `npm run shots` (scripts/shots.mjs), found at build time.
 * src/assets/projects/<slug>/desktop.webp, mobile.webp, full.webp, gallery-1.webp ...
 * A project without files simply has no shots: the drawn cover is used instead.
 */
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("/src/assets/projects/*/*.webp", { eager: true });

export type Shots = {
  desktop: ImageMetadata | null;
  mobile: ImageMetadata | null;
  full: ImageMetadata | null;
  gallery: ImageMetadata[];
};

export function shotsFor(slug: string): Shots {
  const shots: Shots = { desktop: null, mobile: null, full: null, gallery: [] };
  const gallery: Array<[number, ImageMetadata]> = [];
  for (const [file, module] of Object.entries(files)) {
    const match = file.match(/\/src\/assets\/projects\/([^/]+)\/([^/]+)\.webp$/);
    if (!match || match[1] !== slug) continue;
    const name = match[2];
    if (name === "desktop" || name === "mobile" || name === "full") shots[name] = module.default;
    const g = name.match(/^gallery-(\d+)$/);
    if (g) gallery.push([Number(g[1]), module.default]);
  }
  shots.gallery = gallery.sort((a, b) => a[0] - b[0]).map(([, image]) => image);
  return shots;
}

/** The main screenshot of a project: the live desktop shot, else the first manual shot, else none. */
export function coverShot(slug: string): ImageMetadata | null {
  const shots = shotsFor(slug);
  return shots.desktop ?? shots.gallery[0] ?? null;
}

/** The full-page shot is worth scrolling only when it is clearly taller than the frame (16:10). */
export function scrollableFull(slug: string): ImageMetadata | null {
  const full = shotsFor(slug).full;
  return full && full.height / full.width > 0.95 ? full : null;
}
