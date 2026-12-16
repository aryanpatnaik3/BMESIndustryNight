"""Build web-ready logo files in public/brand/ from the source art in branding/.

Run after the branding files change:  python3 scripts/make-brand-assets.py
Crops the transparent padding off the logos, writes 1x/2x PNG + WebP, and builds
favicons from the gear mark. Uses Playwright's Chromium canvas, so no Pillow needed.
"""

import base64
import pathlib

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'branding' / 'Graphic Design' / 'Logo Variants'
OUT = ROOT / 'public' / 'brand'

# (source file, output name, output heights in px, background or None for transparent, crop mode)
JOBS = [
    ('No Date Transparent Logo.png', 'bmes-uci-lockup', [48, 96], None, 'lockup'),
    ('No Date Transparent Logo.png', 'bmes-uci-mark', [40, 80], None, 'mark'),
    ('Gear Logo.png', 'favicon', [32, 180, 512], '#000000', 'square'),
]

JS = """
async ([src, mode, heights, bg]) => {
  const img = new Image(); img.src = src; await img.decode();
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height).data;
  // Content bounds: opaque pixels for transparent art, non-black pixels for art on black.
  const onBlack = mode === 'square';
  let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
  for (let y = 0; y < c.height; y++) for (let i = 0; i < c.width; i++) {
    const p = (y * c.width + i) * 4;
    const hit = onBlack ? d[p] + d[p + 1] + d[p + 2] > 60 : d[p + 3] > 12;
    if (hit) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (mode === 'mark') {
    // The gear sits left of the wordmark: find the first empty column after it.
    let gap = x0;
    for (let i = x0 + 40; i < x1; i++) {
      let empty = true;
      for (let y = y0; y <= y1; y++) if (d[(y * c.width + i) * 4 + 3] > 12) { empty = false; break; }
      if (empty) { gap = i; break; }
    }
    x1 = gap - 1;
  }
  let pad = Math.round((y1 - y0) * (mode === 'square' ? 0.12 : 0.02));
  let sx = x0 - pad, sy = y0 - pad, sw = x1 - x0 + 1 + 2 * pad, sh = y1 - y0 + 1 + 2 * pad;
  if (mode === 'square') { const s = Math.max(sw, sh); sx -= (s - sw) / 2; sy -= (s - sh) / 2; sw = sh = s; }
  const out = [];
  for (const h of heights) {
    const w = Math.round(sw * h / sh);
    const o = document.createElement('canvas'); o.width = w; o.height = h;
    const ox = o.getContext('2d'); ox.imageSmoothingQuality = 'high';
    if (bg) { ox.fillStyle = bg; ox.fillRect(0, 0, w, h); }
    ox.drawImage(c, sx, sy, sw, sh, 0, 0, w, h);
    out.push({ h, w, png: o.toDataURL('image/png'), webp: o.toDataURL('image/webp', 0.92) });
  }
  return out;
}
"""


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        for src, name, heights, bg, mode in JOBS:
            data = 'data:image/png;base64,' + base64.b64encode((SRC / src).read_bytes()).decode()
            for r in page.evaluate(JS, [data, mode, heights, bg]):
                stem = f'{name}-{r["h"]}' if mode == 'square' else f'{name}@{heights.index(r["h"]) + 1}x'
                exts = ['png'] if mode == 'square' else ['png', 'webp']
                for ext in exts:
                    (OUT / f'{stem}.{ext}').write_bytes(base64.b64decode(r[ext].split(',', 1)[1]))
                print(f'{stem}: {r["w"]}x{r["h"]}')
        browser.close()


if __name__ == '__main__':
    main()
