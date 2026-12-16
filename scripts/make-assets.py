"""Generate the OG share image (public/og-image.png) from the brand logo and event facts.
Run: python3 scripts/make-assets.py   (needs the fonts from node_modules, so run after pnpm install)
"""
import base64, pathlib
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
def data_uri(rel):
    return 'data:font/woff2;base64,' + base64.b64encode((root / rel).read_bytes()).decode()

fig = data_uri('node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2')
noto = data_uri('node_modules/@fontsource/noto-sans/files/noto-sans-latin-400-normal.woff2')
LOGO = 'data:image/png;base64,' + base64.b64encode((root / 'public/brand/bmes-uci-lockup@2x.png').read_bytes()).decode()
FONTS = f"""@font-face{{font-family:Figtree;src:url({fig}) format('woff2');font-weight:300 900}}
@font-face{{font-family:Noto;src:url({noto}) format('woff2')}}
body{{margin:0;font-family:Noto,sans-serif;color:#0E1A30;font-variant-numeric:tabular-nums}}
h1,h2,h3,.d{{font-family:Figtree,sans-serif}}"""

# The launch-phase plan: every table open, one highlighted.
tables = ''.join(
    f'<div style="width:86px;height:50px;border-radius:4px;{"background:#4CC38A" if i==9 else "border:2px dashed #9FB3CB"}"></div>'
    for i in range(24))
og = f"""<html><head><style>{FONTS}</style></head><body style="width:1200px;height:630px;background:#0E1A30;color:#fff;position:relative;display:flex;align-items:center;gap:56px;padding:0 72px;box-sizing:border-box">
<div style="position:absolute;left:0;right:0;bottom:0;height:8px;background:linear-gradient(90deg,#4CC38A,#5AC0C8 38%,#498ABC 70%,#185ACC)"></div>
<div style="flex:1"><img src="{LOGO}" alt="" style="height:72px;display:block;margin:0 0 28px"><p class="d" style="color:#4CC38A;font-size:30px;font-weight:600;margin:0">Wednesday, February 17, 2027</p>
<h1 style="font-size:76px;line-height:1.02;letter-spacing:-0.025em;margin:18px 0 0">BMES Industry Night</h1>
<p style="font-size:30px;color:#C4D1E6;margin:22px 0 0;line-height:1.35">Free for companies. 4:30–7:30 PM, Pacific Ballroom, UCI Student Center.</p></div>
<div style="display:grid;grid-template-columns:repeat(4,86px);gap:14px;padding:26px;border:2px solid #C4D1E6;border-radius:10px">{tables}</div></body></html>"""

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1200, 'height': 630})
    pg.set_content(og); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
    pg.screenshot(path=str(root / 'public/og-image.png'))
    b.close()
print('ok')
