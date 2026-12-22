// Browser end-to-end checks with local Edge/Chrome (playwright-core).
//   BASE_URL=http://127.0.0.1:3000 INBOX_PASSWORD=... node tests/e2e.mjs
// Never point this at production: it submits the contact form.
import { chromium } from "playwright-core"
import { existsSync } from "node:fs"

const BASE = process.env.BASE_URL || "http://127.0.0.1:3000"
if (/vercel\.app/.test(BASE) && !process.env.ALLOW_PROD_READONLY) throw new Error("Refusing to submit forms against production.")
const INBOX = process.env.INBOX_PASSWORD || ""
const exe = [process.env.BROWSER, "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe"].find((p) => p && existsSync(p))

const results = []
const check = (name, ok, detail = "") => {
  results.push({ name, ok, detail })
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  (" + detail + ")" : ""}`)
}

const browser = await chromium.launch({ executablePath: exe })

for (const [label, viewport] of [["desktop", { width: 1440, height: 900 }], ["phone", { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport })
  const page = await ctx.newPage()
  const errors = []
  page.on("pageerror", (e) => errors.push(e.message))
  page.on("console", (m) => m.type() === "error" && !/favicon|webpack-hmr|Download the React DevTools|status of 401/.test(m.text()) && errors.push(m.text()))
  const bad = []
  page.on("response", (r) => r.status() >= 400 && !r.url().includes("/api/py/") && !r.url().includes("/cv/") && bad.push(`${r.status()} ${r.url()}`))

  await page.goto(BASE + "/", { waitUntil: "networkidle" })
  await page.waitForTimeout(5000) // hero intro
  check(`${label}: h1 names Ivania`, (await page.locator("h1").first().getAttribute("aria-label"))?.includes("Ivania Ajidagba"))
  for (const id of ["work", "ai", "process", "skills", "experience", "contact"]) {
    check(`${label}: section #${id} present`, (await page.locator(`#${id}`).count()) === 1)
  }
  check(`${label}: no horizontal overflow`, !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)))
  check(`${label}: work carousel lists every project`, (await page.locator("#work [aria-roledescription=carousel] button[aria-label]").count()) === 5)

  // nav appears after scrolling past the hero
  await page.evaluate(() => document.getElementById("skills").scrollIntoView({ behavior: "instant" }))
  await page.waitForTimeout(600)
  check(`${label}: sticky nav visible after hero`, await page.locator("header nav").isVisible())

  // The CV is private: no section, no download link, files not served
  check(`${label}: no CV section or download links`, (await page.locator('#cv, a[href*="/cv/"]').count()) === 0)
  for (const f of ["pdf", "docx"]) {
    const r = await page.request.get(`${BASE}/cv/Ivania_Ajidagba_CV.${f}`)
    check(`${label}: CV .${f} not served`, r.status() === 404, `${r.status()}`)
  }
  check(`${label}: AI section shows real screenshots`, (await page.locator("#ai img").count()) === 2)

  // contact form: client validation, then a real submit
  if (label === "desktop") {
    await page.evaluate(() => document.getElementById("contact").scrollIntoView({ behavior: "instant" }))
    await page.waitForSelector("form[data-ready]", { timeout: 15000 })
    await page.click("button[type=submit]")
    check("form: empty submit shows 3 errors", (await page.locator("[id$=-err]").count()) === 3)
    await page.fill("#cf-name", "E2E Test")
    await page.fill("#cf-email", "e2e@example.com")
    await page.fill("#cf-message", "Automated end-to-end test message, please ignore.")
    await page.click("button[type=submit]")
    await page.waitForSelector("#cf-status :text('message is in')", { timeout: 8000 }).catch(() => {})
    check("form: submit shows success", (await page.locator("#cf-status").textContent())?.includes("message is in"))

    // inbox: wrong password, then right one, and HTML is shown as text
    await page.goto(BASE + "/inbox")
    await page.waitForSelector("form[data-ready]", { timeout: 15000 })
    await page.fill("#inbox-pw", "definitely-wrong-password")
    await page.click("text=Open inbox")
    await page.waitForSelector("form [role=alert]", { timeout: 8000 }).catch(() => {})
    check("inbox: wrong password refused", (await page.locator("form [role=alert]").count()) === 1)
    if (INBOX) {
      await page.fill("#inbox-pw", INBOX)
      await page.click("text=Open inbox")
      await page.waitForSelector("text=e2e@example.com", { timeout: 8000 }).catch(() => {})
      check("inbox: right password lists the test message", (await page.locator("text=e2e@example.com").count()) >= 1)
    }
    const robots = (await page.request.get(BASE + "/inbox")).headers()["x-robots-tag"] || ""
    check("inbox: noindex header", robots.includes("noindex"), robots)
  }

  check(`${label}: no failed asset requests`, bad.length === 0, bad.slice(0, 3).join(", "))
  check(`${label}: no console errors`, errors.length === 0, errors.slice(0, 2).join(" | ").slice(0, 200))
  await ctx.close()
}

// reduced motion: the hero settles immediately with stats visible
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" })
  const page = await ctx.newPage()
  await page.goto(BASE + "/", { waitUntil: "networkidle" })
  await page.waitForTimeout(1500)
  const op = await page.locator(".hrh-stat").first().evaluate((el) => getComputedStyle(el).opacity)
  check("reduced motion: hero stats visible without the intro", Number(op) > 0.9, `opacity ${op}`)
  await ctx.close()
}

await browser.close()
const failed = results.filter((r) => !r.ok)
console.log(`\n${results.length - failed.length}/${results.length} passed`)
process.exit(failed.length ? 1 : 0)
