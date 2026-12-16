"""Generate placeholder public assets: the OG share image and the sponsorship packet PDF.
TODO: replace both with BMES-designed versions when brand assets are available.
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

tables = ''.join(
    f'<div style="width:86px;height:50px;border-radius:4px;{"background:#4CC38A" if i==2 else "background:#185ACC" if i in (0,1,4,5,6,11,13,14,17,20,22) else "border:2px dashed #9FB3CB"}"></div>'
    for i in range(24))
og = f"""<html><head><style>{FONTS}</style></head><body style="width:1200px;height:630px;background:#0E1A30;color:#fff;position:relative;display:flex;align-items:center;gap:56px;padding:0 72px;box-sizing:border-box">
<div style="position:absolute;left:0;right:0;bottom:0;height:8px;background:linear-gradient(90deg,#4CC38A,#5AC0C8 38%,#498ABC 70%,#185ACC)"></div>
<div style="flex:1"><img src="{LOGO}" alt="" style="height:72px;display:block;margin:0 0 28px"><p class="d" style="color:#4CC38A;font-size:30px;font-weight:600;margin:0">Thursday, February 18, 2027</p>
<h1 style="font-size:76px;line-height:1.02;letter-spacing:-0.025em;margin:18px 0 0">BMES Industry Night</h1>
<p style="font-size:30px;color:#C4D1E6;margin:22px 0 0;line-height:1.35">Recruit UC Irvine's biomedical engineers. Pacific Ballroom, UCI Student Center.</p></div>
<div style="display:grid;grid-template-columns:repeat(4,86px);gap:14px;padding:26px;border:2px solid #C4D1E6;border-radius:10px">{tables}</div></body></html>"""

tiers = [('Standard','$250','6 ft table · up to 2 reps · company page'),('Silver','$500','Adds résumé book after the event · up to 3 reps · shared social post'),
         ('Gold','$1,000','8 ft table · résumé book 1 week early · logo on signage · placement near entrance'),('Platinum','$2,000','Double table · résumé book 2 weeks early · industry panel seat · first choice of table')]
rows = ''.join(f'<tr><td class="d" style="font-weight:700;padding:12px 0;border-top:1px solid #D4DDEC">{n}</td><td class="d" style="font-weight:600;padding:12px 16px;border-top:1px solid #D4DDEC">{p}</td><td style="padding:12px 0;border-top:1px solid #D4DDEC;color:#44566C">{d}</td></tr>' for n,p,d in tiers)
pdf = f"""<html><head><style>{FONTS} @page{{size:Letter;margin:0.75in}} p,li{{font-size:12pt;line-height:1.55}}</style></head><body>
<div style="background:#0E1A30;border-radius:8px;padding:18px 22px;margin:0 0 22px;display:flex;align-items:center;gap:16px"><img src="{LOGO}" alt="" style="height:56px"><span class="d" style="color:#fff;font-weight:600;font-size:13pt">Biomedical Engineering Society at UC Irvine</span></div>
<h1 style="font-size:34pt;margin:6px 0 4px;letter-spacing:-0.02em">Industry Night 2027</h1>
<p style="font-size:14pt;margin:0;color:#44566C">Sponsorship packet · Thursday, February 18, 2027 · 5:30–8:30 PM · Pacific Ballroom, UCI Student Center</p>
<p style="margin-top:28px">Industry Night is UCI's career event for biomedical engineering. In 2026, 350+ students and 32 companies attended, and 68% of attendees were juniors or seniors.</p>
<h2 style="margin-top:28px">Sponsorship tiers</h2><table style="width:100%;border-collapse:collapse;font-size:12pt">{rows}</table>
<p style="color:#44566C">Startups (&lt;50 employees) and nonprofit or academic labs get 50% off Standard. Early registration by January 15 saves 10%.</p>
<h2 style="margin-top:28px">Key dates</h2><ul><li>Jan 15: Early registration closes</li><li>Jan 29: Registration closes</li><li>Feb 5: Logo, positions and representatives due</li><li>Feb 18: Event day, load-in from 4:30 PM</li></ul>
<h2 style="margin-top:28px">Contact</h2><p>Priya Natarajan, Industry Relations Chair · industry@bmes-uci.example.org</p>
<p style="margin-top:36px;font-size:10pt;color:#44566C">Placeholder packet generated from site data. Replace with the official BMES packet.</p></body></html>"""

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1200, 'height': 630})
    pg.set_content(og); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
    pg.screenshot(path=str(root / 'public/og-image.png'))
    pg.set_content(pdf); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
    pg.pdf(path=str(root / 'public/bmes-industry-night-2027-sponsorship-packet.pdf'), format='Letter', print_background=True)
    b.close()
print('ok')
