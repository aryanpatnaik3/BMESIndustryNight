"""Screenshot every route at 390px and 1440px, and report layout problems.

Usage: build, start `pnpm preview --port 4321`, then
  python3 scripts/screenshots.py [label]
"""
import json, sys, pathlib
from playwright.sync_api import sync_playwright

BASE = 'http://localhost:4321'
ROUTES = ['/', '/companies/', '/companies/register/', '/students/',
          '/students/cardiovance-medical/', '/students/anchorline-health-analytics/', '/404']
WIDTHS = [390, 1440]
label = sys.argv[1] if len(sys.argv) > 1 else 'run'
out = pathlib.Path('screenshots') / label
out.mkdir(parents=True, exist_ok=True)

CHECK = r"""
() => {
  const issues = [];
  const vw = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > vw + 1) issues.push(`horizontal overflow: scrollWidth ${document.documentElement.scrollWidth} > ${vw}`);
  for (const el of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (el.closest('.sr-only')) continue;
    if (r.right > vw + 1 && !el.closest('[class*="overflow-x-auto"]')) issues.push(`off-screen right: <${el.tagName.toLowerCase()} class="${(el.className.baseVal ?? el.className).toString().slice(0,60)}"> right=${Math.round(r.right)}`);
    const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (hasText) {
      const fs = parseFloat(cs.fontSize);
      if (fs < 13) issues.push(`small text ${fs}px: "${el.textContent.trim().slice(0,40)}"`);
      if (el.scrollWidth > el.clientWidth + 1 && cs.overflow !== 'visible' && el.clientWidth > 0) issues.push(`clipped text: "${el.textContent.trim().slice(0,40)}"`);
    }
  }
  // SVG text rendered size (floor plan labels)
  for (const t of document.querySelectorAll('svg text')) {
    const r = t.getBoundingClientRect();
    if (r.height === 0) continue;
    const svg = t.ownerSVGElement; const vb = svg.viewBox.baseVal;
    const scale = svg.getBoundingClientRect().width / vb.width;
    const px = parseFloat(t.getAttribute('font-size')) * scale;
    if (px < 13) issues.push(`small svg text ${px.toFixed(1)}px: "${t.textContent}"`);
  }
  // Touch targets
  for (const el of document.querySelectorAll('a, button, input, select, summary')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || el.closest('.sr-only') || el.classList.contains('sr-only')) continue;
    const lab = el.closest('label'); if (lab && lab.getBoundingClientRect().height >= 44) continue;
    const inline = el.tagName === 'A' && getComputedStyle(el).display === 'inline';
    if (!inline && (r.height < 40)) issues.push(`small target ${Math.round(r.width)}x${Math.round(r.height)}: ${el.tagName} "${(el.textContent||el.getAttribute('aria-label')||'').trim().slice(0,30)}"`);
  }
  return [...new Set(issues)].slice(0, 40);
}
"""

report = {}
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    for w in WIDTHS:
        ctx = browser.new_context(viewport={'width': w, 'height': 900}, reduced_motion='reduce')
        page = ctx.new_page()
        errors = []
        page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: errors.append(str(e)))
        for route in ROUTES:
            errors.clear()
            page.goto(BASE + route)
            page.wait_for_load_state('networkidle'); page.wait_for_timeout(600)
            name = (route.strip('/').replace('/', '_') or 'home')
            page.screenshot(path=str(out / f'{name}@{w}.png'), full_page=True)
            issues = page.evaluate(CHECK)
            report[f'{route} @{w}'] = {'issues': issues, 'console': list(errors)}
        ctx.close()
    browser.close()

print(json.dumps(report, indent=1))
