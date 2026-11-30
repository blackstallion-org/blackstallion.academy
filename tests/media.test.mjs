import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

// Deployments (Vercel builds from git) contain only the files tracked in the repository. The PNG masters in
// public/media are git-ignored, so every still must resolve to its shipped WebP copy or to a remote URL.
test("every media key resolves to a shipped file or a remote URL when local media is off", async () => {
  delete process.env.NEXT_PUBLIC_LOCAL_MEDIA;
  delete process.env.NEXT_PUBLIC_MEDIA_BASE_URL;
  const { media, mediaSrc } = await loadTs("lib/content/media.ts");
  const missing = [];
  for (const key of Object.keys(media)) {
    const src = mediaSrc(key);
    assert.ok(src, `${key} has no source`);
    if (/^https:\/\//.test(src)) continue;
    assert.doesNotMatch(src, /^\/media\/.+\.(png|jpe?g)$/i, `${key} points at a git-ignored PNG/JPEG master`);
    if (!existsSync(path.join(root, "public", src))) missing.push(`${key} → ${src}`);
  }
  assert.deepEqual(missing, []);
});

// 30 Nov 2026: the last four CDN-only stills (the academy day) are shipped locally, so every still is self-hosted (G13).
// A key with no local file would load a ~7.5 MB master from a third-party CDN that can lapse; keep it that way.
test("every still is self-hosted: no key is CDN-only", async () => {
  const { media } = await loadTs("lib/content/media.ts");
  const cdnOnly = Object.keys(media).filter((k) => media[k].file === "");
  assert.deepEqual(cdnOnly, []);
});

test("shippedFile swaps only /media stills to WebP", async () => {
  const { shippedFile } = await loadTs("lib/content/media.ts");
  assert.equal(shippedFile("/media/rearing.png"), "/media/rearing.webp");
  assert.equal(shippedFile("/media/a-b.JPG"), "/media/a-b.webp");
  assert.equal(shippedFile("/images/curriculum-hero-statue.webp"), "/images/curriculum-hero-statue.webp");
  assert.equal(shippedFile("/images/ledger/node_01.png"), "/images/ledger/node_01.png");
});
