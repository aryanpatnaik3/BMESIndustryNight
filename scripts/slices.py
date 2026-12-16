"""Save full-page screenshots as readable vertical slices: python3 scripts/slices.py <route> <width> <outdir> [sliceHeight]"""
import sys, pathlib
from playwright.sync_api import sync_playwright
route, w, out = sys.argv[1], int(sys.argv[2]), pathlib.Path(sys.argv[3])
h = int(sys.argv[4]) if len(sys.argv) > 4 else (1400 if w < 800 else 1100)
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_page(viewport={'width': w, 'height': 900}, reduced_motion='reduce')
    pg.goto('http://localhost:4321' + route); pg.wait_for_load_state('networkidle'); pg.wait_for_timeout(600)
    total = pg.evaluate('document.documentElement.scrollHeight')
    name = route.strip('/').replace('/', '_') or 'home'
    i = 0
    for y in range(0, total, h):
        pg.screenshot(path=str(out / f'{name}@{w}-{i}.png'), full_page=True, clip={'x': 0, 'y': y, 'width': w, 'height': min(h, total - y)})
        i += 1
    print(name, w, 'slices:', i)
    b.close()
