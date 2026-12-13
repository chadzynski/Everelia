# Everelia brand assets

Master brand mark — the "E." motif approved by Adrian 2026-12-13, matching the live favicon and the everelia.com palette.

- `everelia-mark.svg` — vector master (infinitely scalable; letterform outlined to path, no font dependency — renders identically everywhere)
- `everelia-mark-128.png` / `-256.png` / `-512.png` / `-1024.png` — raster exports for avatars, app icons, and upload slots (square, opaque ink field)

## Provenance

- Letterform: "E" outlined from **Gelasio Bold** (Georgia-metric serif, SIL OFL — Google Fonts), converted to vector path so the mark carries no font dependency.
- Palette: site ink `#0d1015`, brass `#d9a441` (the live everelia.com design tokens).
- Dot: brass period at the lower right — the wordmark's signature "E." motif.

## Notes

- This directory is **excluded from website deploys** (`s3 sync --exclude "brand/*"`) — brand assets are versioned here but never published to the site bucket.
- The live favicon (repo root `favicon.svg`) carries the same design as SVG text with a Georgia-first font stack; the path-outlined master here is the platform-identical reference.
