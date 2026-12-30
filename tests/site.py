import shutil
"""Run with Python and Playwright against the local static server."""
from playwright.sync_api import sync_playwright

URL = "http://127.0.0.1:8000/"

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=shutil.which('chromium'))
    page = browser.new_page(reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(URL)
    assert page.evaluate("""[...document.links].every(a =>
        !a.hash || document.getElementById(a.hash.slice(1)))""")
    for width in [320, 360, 390, 760, 761, 768, 820, 900, 1001, 1151, 1440]:
        page.set_viewport_size(dict(width=width, height=840))
        assert page.evaluate("document.documentElement.scrollWidth") == width, width
    page.set_viewport_size(dict(width=360, height=800))
    page.click('.menu-toggle')
    page.click('.mobile-contact')
    assert page.is_hidden('#navlinks')
    page.click('.footer-bottom a[href="#inicio"]')
    assert page.evaluate("scrollY") == 0
    for link in page.locator('.service-card a[data-service]').all():
        link.click()
        assert page.input_value('#service') == link.get_attribute('data-service')
    for tab in page.locator('.demo-tab').all():
        tab.click()
        page.click('#demo-run')
        page.click('#demo-contact')
        assert page.input_value('#service')
    page.fill('#name', 'Teste')
    page.fill('#email', 'teste@example.org')
    page.fill('#message', 'Exemplo')
    page.click('[type=submit]')
    assert page.is_visible('#form-result') and not page.evaluate('location.search')
    with page.expect_download() as event:
        page.click('#download-brief')
    assert 'Exemplo' in event.value.path().read_text()
    page.fill('#message', 'Alterado')
    assert page.is_hidden('#form-result')
    assert not errors, errors
    page.set_default_timeout(3000)
    def choose(selector, index):
        page.locator(selector+" button").nth(index).click()

    for width in (320, 1280):
        page.set_viewport_size(dict(width=width, height=900))
        for i, name in enumerate(["Operations","Flow","Analytics","Assist","Connect"]):
            choose("#products",i)
            assert page.evaluate("document.documentElement.scrollWidth") == width
            if i==0:
                page.locator("#sandbox select").last.select_option("Caio")
                page.locator("#sandbox input").last.check()
                assert "2 de 3" in page.inner_text("#progress")
            elif i==1:
                page.select_option("#sandbox select","3200")
                page.click("#approve")
                assert "diretoria" in page.inner_text("#feedback")
                page.click("#approve")
                assert "liberado" in page.inner_text("#feedback")
                page.click("#reset")
                page.click("#deny")
                assert "sem compra" in page.inner_text("#feedback")
            elif i==2:
                choose("#period",1)
                assert "437" in page.inner_text("#chart")
            elif i==3:
                page.fill("#sandbox input","Como pedir reembolso?")
                page.click("#sandbox button")
                assert "comprovante" in page.inner_text("#answer")
            else:
                page.click("#route")
                for btn in page.locator("#sandbox .item button").all():
                    btn.click()
                assert "Pendentes: 0" in page.inner_text("#feedback")
            page.click("#product-link")
            assert page.input_value("#service")=="Savelli "+name
    for i in range(5):
        choose("#sectors",i)
        page.click("#sector-link")
        assert page.inner_text("#context").startswith(page.locator("#sectors button").nth(i).inner_text())
    page.click("[type=submit]")
    assert page.is_hidden("#wa-brief") and page.is_hidden("#email-brief")
    for box in page.locator("#switches input").all():
        box.check()
    assert "15 min recuperados" in page.inner_text("#comparison")
    for rate,expect in [("0","0,00"),("60","6.930,00"),("100","11.550,00")]:
        page.fill("#rate",rate)
        assert expect in page.inner_text("#estimate")
    assert "138.600,00" in page.inner_text("#estimate")
    page.fill("#hours","25")
    assert "R$" not in page.inner_text("#estimate")
    page.fill("#hours","2.5")
    page.click("#calc-link")
    assert page.input_value("#service")=="Automação de processos"
    assert not errors, errors
    static = browser.new_page(java_script_enabled=False)
    static.goto(URL)
    assert static.is_hidden('#lead-form')
    page.goto(URL)
    founder = page.locator("#matheus .founder-card a")
    assert founder.get_attribute("href") == "https://decamservice.com/portfolio/"
    assert founder.get_attribute("target") == "_blank"
    assert "noopener" in founder.get_attribute("rel")
    assert page.locator('a[href="#matheus"]').count() >= 2
    assert page.locator(".projects article:visible").count() == 3
    for category, count in {"bi":4,"mobile":1,"ia":2,"docs":2,"auto":3,"infra":1,"all":13}.items():
        page.click(f'[data-filter="{category}"]')
        assert page.locator(".projects article:visible").count() == count
    assert page.evaluate("document.documentElement.scrollWidth == innerWidth")
    page.locator(".projects a").first.click()
    assert "RideCheck Web" in page.inner_text("#context")
    assert page.input_value("#service") == "Sistemas personalizados"
    assert static.locator(".projects article:visible").count() == 13
    links = page.locator(".details-link").evaluate_all("links => links.map(a => a.href)")
    assert len(links) == 4
    for url, product in zip(links, ["Flow", "Assist", "Analytics", "Operations"]):
        page.set_viewport_size(dict(width=320,height=800))
        assert page.goto(url).ok
        assert page.evaluate("document.documentElement.scrollWidth") == 320
        assert page.locator("h1").count() == 1
        page.click(".actions .primary")
        assert page.locator("#service option:checked").get_attribute("data-slug") == url.split("/")[-2]
        page.goto(url)
        page.click(".actions .subtle")
        assert page.inner_text("#product-name") == "Savelli " + product
    assert not errors, errors
    browser.close()
    print('OK')
