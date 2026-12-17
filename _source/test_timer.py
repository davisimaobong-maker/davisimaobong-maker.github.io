"""Run from _source after npm run build with Python Playwright and Chromium installed."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import os

def test_timer():
    root = Path(__file__).parent / "dist"
    with sync_playwright() as runtime:
        browser = runtime.chromium.launch(executable_path=os.getenv("CHROMIUM"), args=["--no-sandbox"])
        page = browser.new_page(has_touch=True, reduced_motion="reduce")
        page.route("https://portfolio.test/**", lambda route: route.fulfill(
            path=root / (urlparse(route.request.url).path.strip("/") or "index.html")))
        page.goto("https://portfolio.test/?project=timer")
        targets = page.locator(".hot")
        targets.first.wait_for()
        assert targets.count() == 22
        for target in targets.all():
            target.hover()
            assert page.locator(".magnifier span").text_content() == target.text_content()
            target.click()
            assert target.get_attribute("aria-pressed") == "true"
            page.keyboard.press("Escape")
        assert page.locator(".beam.lit").count() == 2
        page.get_by_role("button", name="Intended", exact=True).click()
        assert page.locator(".beam.lit").count() == 1
        page.locator(".rc summary").click()
        page.locator(".rc select").select_option("10")
        assert "0.110" in page.locator(".rc output").text_content()
        for width in (320,390,768):
            page.set_viewport_size({"width":width,"height":860})
            page.locator(".hot[aria-label^=D1]").tap()
            assert page.locator(".magnifier span").text_content()=="D1"
            assert page.evaluate("document.body.scrollWidth") == width
            page.keyboard.press("Escape")
        browser.close()

if __name__ == "__main__":
    test_timer()
    print("Timer checks passed")
