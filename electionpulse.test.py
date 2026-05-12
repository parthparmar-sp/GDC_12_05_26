import sys, time, json
from playwright.sync_api import sync_playwright

BASE_URL = "http://localhost:4173"
results = []

def log(status, test, msg=""):
    icon = "✅" if status == "PASS" else "❌"
    line = f"{icon} [{status}] {test}" + (f" — {msg}" if msg else "")
    results.append({"status": status, "test": test, "msg": msg})
    print(line, flush=True)

def run_tests():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path="/opt/google/chrome/chrome",
            args=["--no-sandbox","--disable-dev-shm-usage","--disable-gpu","--headless=new"]
        )
        ctx = browser.new_context(viewport={"width":1400,"height":900})
        page = ctx.new_page()

        # T01
        try:
            page.goto(BASE_URL, timeout=10000)
            page.wait_for_selector("nav", timeout=5000)
            log("PASS","T01 — Page loads successfully")
        except Exception as e:
            log("FAIL","T01 — Page loads", str(e)[:80])

        # T02
        try:
            txt = page.locator("nav").inner_text()
            assert "ElectionPulse" in txt
            log("PASS","T02 — Brand logo 'ElectionPulse AI' in navbar")
        except Exception as e:
            log("FAIL","T02 — Brand logo", str(e)[:80])

        # T03
        try:
            for tab in ["overview","analytics","predictions","alerts","chat"]:
                assert tab in page.locator("nav").inner_text().lower()
            log("PASS","T03 — All 5 navigation tabs present")
        except Exception as e:
            log("FAIL","T03 — Navigation tabs", str(e)[:80])

        # T04
        try:
            page.wait_for_selector("text=Gujarat Election Intelligence", timeout=5000)
            log("PASS","T04 — Hero section renders")
        except Exception as e:
            log("FAIL","T04 — Hero section", str(e)[:80])

        # T05
        try:
            page.wait_for_selector("text=68.3%", timeout=3000)
            log("PASS","T05 — Stat card: 68.3% avg turnout displayed")
        except Exception as e:
            log("FAIL","T05 — Stat cards", str(e)[:80])

        # T06
        try:
            svgs = page.locator("svg").count()
            assert svgs >= 2
            log("PASS",f"T06 — Charts render ({svgs} SVG elements on Overview)")
        except Exception as e:
            log("FAIL","T06 — Charts render", str(e)[:80])

        # T07
        try:
            btn = page.locator("button").filter(has_text="Generate AI Summary").first
            assert btn.is_visible()
            log("PASS","T07 — 'Generate AI Summary' button present")
        except Exception as e:
            log("FAIL","T07 — AI Summary button", str(e)[:80])

        # T08
        try:
            page.locator("nav button").filter(has_text="analytics").click()
            time.sleep(1.2)
            page.wait_for_selector("text=Constituency Intelligence Board", timeout=5000)
            log("PASS","T08 — Analytics tab loads: Constituency table visible")
        except Exception as e:
            log("FAIL","T08 — Analytics tab", str(e)[:80])

        # T09
        try:
            rows = page.locator("tbody tr").count()
            assert rows >= 8
            log("PASS",f"T09 — Table has {rows} constituency rows")
        except Exception as e:
            log("FAIL","T09 — Table rows", str(e)[:80])

        # T10
        try:
            page.wait_for_selector("text=HIGH", timeout=3000)
            log("PASS","T10 — Risk badges render (HIGH visible)")
        except Exception as e:
            log("FAIL","T10 — Risk badges", str(e)[:80])

        # T11
        try:
            radar = page.locator("text=Party Performance Radar").first
            assert radar.is_visible()
            log("PASS","T11 — Radar chart 'Party Performance' visible")
        except Exception as e:
            log("FAIL","T11 — Radar chart", str(e)[:80])

        # T12
        try:
            page.locator("nav button").filter(has_text="predictions").click()
            time.sleep(1.2)
            page.wait_for_selector("text=62%", timeout=5000)
            log("PASS","T12 — Predictions tab: NDP 62% probability visible")
        except Exception as e:
            log("FAIL","T12 — Predictions tab", str(e)[:80])

        # T13
        try:
            page.wait_for_selector("text=31%", timeout=3000)
            log("PASS","T13 — UPF 31% win probability card displayed")
        except Exception as e:
            log("FAIL","T13 — UPF probability", str(e)[:80])

        # T14
        try:
            btn = page.locator("button").filter(has_text="Run AI Predictions").first
            assert btn.is_visible()
            log("PASS","T14 — 'Run AI Predictions' CTA button present")
        except Exception as e:
            log("FAIL","T14 — Predictions button", str(e)[:80])

        # T15
        try:
            page.locator("nav button").filter(has_text="alerts").click()
            time.sleep(1.2)
            page.wait_for_selector("text=Surat North", timeout=5000)
            log("PASS","T15 — Alerts tab: 'Surat North' alert visible")
        except Exception as e:
            log("FAIL","T15 — Alerts tab", str(e)[:80])

        # T16
        try:
            page.wait_for_selector("text=Abnormal Swing", timeout=3000)
            log("PASS","T16 — Alert detail 'Abnormal Swing' text shown")
        except Exception as e:
            log("FAIL","T16 — Alert detail", str(e)[:80])

        # T17
        try:
            btn = page.locator("button").filter(has_text="Scan for Anomalies").first
            assert btn.is_visible()
            log("PASS","T17 — 'Scan for Anomalies' AI button present")
        except Exception as e:
            log("FAIL","T17 — Scan button", str(e)[:80])

        # T18
        try:
            page.locator("nav button").filter(has_text="chat").click()
            time.sleep(1.2)
            page.wait_for_selector("text=ELECTIONPULSE AI", timeout=5000)
            log("PASS","T18 — Chat tab: AI header label visible")
        except Exception as e:
            log("FAIL","T18 — Chat tab", str(e)[:80])

        # T19
        try:
            page.wait_for_selector("text=Hello", timeout=3000)
            log("PASS","T19 — Chat welcome message displayed")
        except Exception as e:
            log("FAIL","T19 — Chat welcome", str(e)[:80])

        # T20
        try:
            inp = page.locator("input").first
            assert inp.is_visible()
            log("PASS","T20 — Chat input field visible")
        except Exception as e:
            log("FAIL","T20 — Chat input", str(e)[:80])

        # T21
        try:
            page.locator("text=Who is leading overall?").first.click()
            time.sleep(0.4)
            val = page.locator("input").first.input_value()
            assert len(val) > 3
            log("PASS","T21 — Quick question click fills chat input")
        except Exception as e:
            log("FAIL","T21 — Quick question", str(e)[:80])

        # T22
        try:
            btn = page.locator("button").filter(has_text="Send").first
            assert btn.is_visible()
            log("PASS","T22 — 'Send' button in chat visible")
        except Exception as e:
            log("FAIL","T22 — Send button", str(e)[:80])

        # T23
        try:
            page.locator("nav button").filter(has_text="overview").click()
            time.sleep(1)
            page.wait_for_selector("text=Gujarat Election Intelligence", timeout=5000)
            log("PASS","T23 — Tab navigation: back to Overview works")
        except Exception as e:
            log("FAIL","T23 — Back to Overview", str(e)[:80])

        # T24
        try:
            page.set_viewport_size({"width":390,"height":844})
            time.sleep(0.5)
            assert page.locator("nav").is_visible()
            log("PASS","T24 — Mobile viewport (390px): nav still renders")
        except Exception as e:
            log("FAIL","T24 — Mobile viewport", str(e)[:80])

        # T25
        try:
            page.set_viewport_size({"width":1400,"height":900})
            time.sleep(0.5)
            page.screenshot(path="/home/claude/electionpulse/test-screenshot.png")
            log("PASS","T25 — Screenshot captured")
        except Exception as e:
            log("FAIL","T25 — Screenshot", str(e)[:80])

        browser.close()

    passed = sum(1 for r in results if r["status"] == "PASS")
    failed = len(results) - passed
    total  = len(results)
    score  = round(passed/total*100)
    print("\n" + "═"*55)
    print(f"  PLAYWRIGHT RESULTS — ElectionPulse AI")
    print("═"*55)
    print(f"  ✅  PASSED : {passed} / {total}")
    print(f"  ❌  FAILED : {failed} / {total}")
    print(f"  📊  SCORE  : {score}%")
    print("═"*55)
    with open("/home/claude/electionpulse/test-results.json","w") as f:
        json.dump({"passed":passed,"failed":failed,"total":total,"score":score,"results":results},f,indent=2)

run_tests()
