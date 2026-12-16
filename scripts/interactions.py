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
    # Gallery (launch phase: the 20 companies from 2026)
    def gallery_search():
        pg = page()
        pg.goto(BASE + '/students/')
        expect(pg.get_by_text('Showing all 20 companies')).to_be_visible()
        pg.fill('#company-search', 'neuro')
        count = pg.locator('ul.grid > li').count()
        assert 2 <= count < 20, f'"neuro" matched {count}'
        pg.fill('#company-search', 'orthopedic spine')
        expect(pg.get_by_role('heading', name='Orthofix')).to_be_visible()
    check('search matches company descriptions', gallery_search)

    def gallery_url_state():
        pg = page()
        pg.goto(BASE + '/students/')
        pg.get_by_role('button', name='Biotech').click()
        assert 'industry=Biotech' in pg.url, pg.url
        pg.reload()
        expect(pg.get_by_text('Showing 2 of 20 companies')).to_be_visible()
        expect(pg.get_by_role('button', name='Biotech')).to_have_attribute('aria-pressed', 'true')
    check('filters persist in the URL', gallery_url_state)

    def gallery_past_mode():
        pg = page()
        pg.goto(BASE + '/students/')
        assert pg.locator('#sort').is_hidden(), 'sort should be hidden for past companies'
        assert pg.locator('#major').count() == 0, 'major filter should be hidden'
        expect(pg.get_by_label('Hiring now')).to_be_hidden()
        expect(pg.get_by_text('Attended 2026').first).to_be_visible()
        assert pg.get_by_role('heading', name='Find them on the floor').count() == 0, 'map should be hidden'
    check('past-company gallery hides roles, sort and map', gallery_past_mode)

    def gallery_empty_state():
        pg = page()
        pg.goto(BASE + '/students/')
        pg.fill('#company-search', 'zzzz')
        expect(pg.get_by_text(re.compile(r'^No companies match “zzzz”'))).to_be_visible()
        pg.get_by_role('button', name='Clear search and filters').click()
        expect(pg.get_by_text('Showing all 20 companies')).to_be_visible()
    check('empty state names the term and clears', gallery_empty_state)

    def gallery_save():
        pg = page()
        pg.goto(BASE + '/students/')
        pg.get_by_role('button', name='Save Abbott to your list').click()
        expect(pg.get_by_role('button', name='Saved. Remove Abbott from your list')).to_be_visible()
        pg.get_by_label('My saved companies').check()
        expect(pg.get_by_text('Showing 1 of 20 companies')).to_be_visible()
        pg.goto(BASE + '/students/abbott/')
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
        pg.locator('#company-filters').get_by_role('button', name='Biotech').click()
        pg.get_by_role('button', name='Show 2 companies').click()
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

    def register_form():
        pg = page()
        pg.goto(BASE + '/companies/')
        pg.get_by_role('link', name='Register your company').first.click()
        pg.wait_for_url('**/companies/register/')
        link = pg.get_by_role('link', name=re.compile('Open the registration form'))
        href = link.get_attribute('href')
        assert href.startswith('https://docs.google.com/forms/') and href.endswith('/viewform'), href
        assert link.get_attribute('target') == '_blank'
    check('register page links to the Google Form', register_form)

    def free_event_copy():
        pg = page()
        pg.goto(BASE + '/')
        legend = pg.get_by_role('list', name='Floor plan key').inner_text()
        assert 'Booked' not in legend, legend
        expect(pg.get_by_text('Every table is open, and it’s free')).to_be_visible()
        for route in ['/', '/companies/', '/companies/register/', '/students/', '/students/abbott/']:
            pg.goto(BASE + route)
            text = pg.inner_text('body')
            prices = [m for m in re.findall(r'\$\d[\d,]*', text) if m != '$0']
            assert not prices, f'{route}: {prices}'
            for stale in ['Platinum', 'Silver', 'Thursday', '5:30', 'sponsor', 'résumé book']:
                assert stale not in text, f'{route}: found "{stale}"'
    check('launch version: no bookings, prices or tiers', free_event_copy)

    def countdown():
        pg = page()
        pg.goto(BASE + '/')
        expect(pg.locator('[data-countdown]')).to_contain_text('days away')
    check('countdown fills in', countdown)

    def no_js_gallery():
        ctx = b.new_context(java_script_enabled=False)
        pg = ctx.new_page()
        pg.goto(BASE + '/students/')
        assert pg.locator('ul.grid > li').count() == 20
    check('gallery lists all companies without JavaScript', no_js_gallery)

    def links_resolve():
        pg = page()
        seen = set()
        for route in ['/', '/companies/', '/companies/register/', '/students/', '/students/abbott/', '/students/orsynx/', '/404']:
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
