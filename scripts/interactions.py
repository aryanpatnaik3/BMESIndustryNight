"""End-to-end interaction checks against a running preview server (default http://localhost:4321).

  python3 scripts/interactions.py

Exits non-zero if any check fails.
"""
import re
import sys
from playwright.sync_api import sync_playwright, expect

BASE = 'http://localhost:4321'
failures = []


def check(name, fn):
    try:
        fn()
        print(f'PASS  {name}')
    except Exception as e:  # noqa: BLE001
        failures.append(name)
        print(f'FAIL  {name}: {str(e).splitlines()[0][:200]}')


with sync_playwright() as p:
    b = p.chromium.launch()
    errors = []

    def page(w=1440, h=900, **kw):
        ctx = b.new_context(viewport={'width': w, 'height': h}, **kw)
        pg = ctx.new_page()
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        goto = pg.goto

        def goto_settled(url, **kw):
            r = goto(url, **kw)
            pg.wait_for_load_state('networkidle')
            if '/students/' in url and url.rstrip('/').endswith('students') or '/students/?' in url:
                pg.wait_for_selector('astro-island:not([ssr])')  # gallery hydrated
            return r

        pg.goto = goto_settled
        return pg

    # Gallery
    def gallery_search_roles():
        pg = page()
        pg.goto(BASE + '/students/')
        pg.fill('#company-search', 'intern')
        expect(pg.get_by_text('Showing all 12 companies')).to_be_hidden()
        assert pg.locator('#company-search').input_value() == 'intern'
        count = pg.locator('ul.grid > li').count()
        assert count >= 5, f'"intern" matched only {count}'
        pg.fill('#company-search', 'mechanical engineering')
        assert pg.locator('ul.grid > li').count() >= 3
    check('search matches roles and majors', gallery_search_roles)

    def gallery_url_state():
        pg = page()
        pg.goto(BASE + '/students/')
        pg.get_by_role('button', name='Biotech').click()
        pg.select_option('#sort', 'name')
        assert 'industry=Biotech' in pg.url and 'sort=name' in pg.url, pg.url
        pg.reload()
        expect(pg.get_by_text('Showing 3 of 12 companies')).to_be_visible()
        expect(pg.get_by_role('button', name='Biotech')).to_have_attribute('aria-pressed', 'true')
    check('filters and sort persist in the URL', gallery_url_state)

    def gallery_empty_hint():
        pg = page()
        pg.goto(BASE + '/students/?sort=open')
        pg.fill('#company-search', 'co-ops')
        if pg.locator('ul.grid > li').count() == 0:
            pg.get_by_role('button', name='Show co-op roles').click()
            assert 'type=Co-op' in pg.url
        pg.fill('#company-search', 'zzzz')
        expect(pg.get_by_text(re.compile(r'^No companies match “zzzz”'))).to_be_visible()
        pg.get_by_role('button', name='Clear search and filters').click()
        expect(pg.get_by_text('Showing all 12 companies')).to_be_visible()
        assert 'sort=open' in pg.url, 'clearing should keep the sort'
    check('empty state names the term and keeps sort', gallery_empty_hint)

    def gallery_save():
        pg = page()
        pg.goto(BASE + '/students/')
        pg.get_by_role('button', name='Save Cardiovance Medical to your list').click()
        expect(pg.get_by_role('button', name='Saved. Remove Cardiovance Medical from your list')).to_be_visible()
        pg.get_by_label('My saved companies').check()
        expect(pg.get_by_text('Showing 1 of 12 companies')).to_be_visible()
        pg.goto(BASE + '/students/cardiovance-medical/')
        expect(pg.get_by_role('button', name='Saved to my list')).to_be_visible()
        pg.get_by_role('button', name='Saved to my list').click()
        expect(pg.get_by_role('button', name='Save to my list')).to_be_visible()
    check('save to my list works across gallery and company page', gallery_save)

    def mobile_filters():
        pg = page(390, 844)
        pg.goto(BASE + '/students/')
        btn = pg.get_by_role('button', name='Filters')
        expect(btn).to_have_attribute('aria-expanded', 'false')
        btn.click()
        expect(btn).to_have_attribute('aria-expanded', 'true')
        assert pg.locator('#major').count() == 1, 'duplicate #major'
        pg.locator('#company-filters').get_by_role('button', name='Biotech').click()
        pg.get_by_role('button', name='Show 3 companies').click()
        expect(btn).to_have_attribute('aria-expanded', 'false')
    check('mobile filter panel opens, applies, and closes', mobile_filters)

    def mobile_menu():
        pg = page(390, 844)
        pg.goto(BASE + '/companies/')
        menu = pg.locator('details.mobile-menu')
        pg.locator('details.mobile-menu summary').click()
        expect(menu).to_have_attribute('open', '')
        pg.keyboard.press('Escape')
        expect(menu).not_to_have_attribute('open', '')
        pg.locator('details.mobile-menu summary').click()
        pg.mouse.click(200, 700)
        expect(menu).not_to_have_attribute('open', '')
    check('mobile menu opens and closes (Escape, outside click)', mobile_menu)

    def student_header_cta():
        pg = page(390, 844)
        pg.goto(BASE + '/students/')
        assert pg.locator('header a', has_text='Register').filter(visible=True).count() == 0
    check('no register CTA in the mobile header on student pages', student_header_cta)

    def tier_to_register():
        pg = page()
        pg.goto(BASE + '/companies/')
        pg.get_by_role('link', name='Choose Platinum').first.click()
        pg.wait_for_url('**/companies/register/?tier=platinum')
        expect(pg.get_by_text('Tier selected: Platinum')).to_be_visible()
        href = pg.locator('#reserve-email').get_attribute('href')
        assert 'Tier%3A%20Platinum' in href, href
    check('tier choice carries into the reservation email', tier_to_register)

    def map_links():
        pg = page()
        pg.goto(BASE + '/students/')
        pg.get_by_role('link', name='Table 18: NeuroLattice').click()
        pg.wait_for_url('**/students/neurolattice/')
    check('student map tables link to company pages', map_links)

    def countdown():
        pg = page()
        pg.goto(BASE + '/')
        expect(pg.locator('[data-countdown]')).to_contain_text('days away')
    check('countdown fills in', countdown)

    def no_js_gallery():
        ctx = b.new_context(java_script_enabled=False)
        pg = ctx.new_page()
        pg.goto(BASE + '/students/')
        assert pg.locator('ul.grid > li').count() == 12
    check('gallery lists all companies without JavaScript', no_js_gallery)

    def links_resolve():
        pg = page()
        seen = set()
        for route in ['/', '/companies/', '/companies/register/', '/students/', '/students/cardiovance-medical/', '/404']:
            pg.goto(BASE + route)
            for href in pg.eval_on_selector_all('a[href^="/"]', 'els => els.map(e => e.getAttribute("href"))'):
                seen.add(href.split('#')[0].split('?')[0])
        bad = [h for h in sorted(seen) if pg.request.get(BASE + h).status != 200]
        for asset in ['/og-image.png', '/brand/favicon-32.png', '/brand/bmes-uci-lockup@2x.webp', '/sitemap-index.xml']:
            if pg.request.get(BASE + asset).status != 200:
                bad.append(asset)
        assert not bad, bad
    check('all internal links and assets resolve', links_resolve)

    check('no console or page errors', lambda: (_ for _ in ()).throw(AssertionError(errors[:3])) if errors else None)
    b.close()

print(f'\n{len(failures)} failed' if failures else '\nall passed')
sys.exit(1 if failures else 0)
