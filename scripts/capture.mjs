// Captures real screenshots of each project for the portfolio.
//   node scripts/capture.mjs [projectId ...]
// Ring cards: portrait phone screens (9:16) for the Halo Ring Hero.
// Desktop: first screen (16:10) for Case Stack cards, plus full-page desktop and
// mobile captures that scroll inside the case-study device frames.
// Read-only: it only visits pages and types one demo question into ChatBuddy
// (which runs locally in demo mode). It never submits forms on live sites.
import { chromium } from "playwright-core"
import sharp from "sharp"
import { existsSync, mkdirSync } from "node:fs"
import { join } from "node:path"

const OUT = "public/work"
const CHATBUDDY = process.env.CHATBUDDY_URL || "http://127.0.0.1:3911"

const PROJECTS = [
  { id: "lash-by-rita", base: "https://lash-by-rita.vercel.app", pages: ["/"], ring: [0, 0.14, 0.3, 0.46, 0.62, 0.8] },
  { id: "kcal", base: "https://www.kcalproject.site", pages: ["/"], ring: [0, 0.14, 0.3, 0.46, 0.62, 0.8] },
  { id: "nestwell-realty", base: "https://nestwell-realty.vercel.app", pages: ["/", "/properties.html", "/property.html?id=gwarinpa-terrace"], ring: [0, 0.3, 0.6] },
  { id: "clipforge", base: "https://clipforgehq.vercel.app", pages: ["/"], ring: [0, 0.35, 0.7] },
  { id: "chatbuddy", base: CHATBUDDY, pages: ["/"], ring: [0], chat: true },
]

const BROWSERS = [
  process.env.BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
].filter(Boolean)
const executablePath = BROWSERS.find((p) => existsSync(p))
if (!executablePath) throw new Error("No Edge/Chrome found. Set BROWSER=/path/to/browser.")

const only = process.argv.slice(2)
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

async function settle(page) {
  // walk down the page so lazy images and scroll reveals load, then back to top
  const h = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < h; y += 600) {
    await page.evaluate((v) => window.scrollTo(0, v), y)
    await wait(120)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await wait(500)
}

async function save(buf, file, width) {
  // WebP cannot exceed 16383px a side, so very long full-page captures keep only their top.
  const m = await sharp(buf).metadata()
  const scale = Math.min(1, width / m.width)
  const height = Math.min(m.height, Math.floor(16000 / scale))
  await sharp(buf).extract({ left: 0, top: 0, width: m.width, height }).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(file)
}

const QUESTIONS = ["What are your delivery options?", "Do you have any hoodies?", "How do I return an item?"]
async function chat(page, q = QUESTIONS[0]) {
  await page.fill("#user-input", q)
  await page.press("#user-input", "Enter")
  await wait(3500)
}

const browser = await chromium.launch({ executablePath })
let n = 0
for (const p of PROJECTS) {
  if (only.length && !only.includes(p.id)) continue
  const dir = join(OUT, p.id)
  mkdirSync(dir, { recursive: true })

  // phone: ring cards + full mobile page
  const phone = await browser.newContext({ viewport: { width: 432, height: 768 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: "reduce" })
  const mp = await phone.newPage()
  let card = 0
  for (const [i, path] of p.pages.entries()) {
    await mp.goto(p.base + path, { waitUntil: "networkidle", timeout: 60000 })
    await settle(mp)
    if (p.chat) {
      // greeting, then one card per answered question
      await save(await mp.screenshot(), join(dir, `ring-${String(++card).padStart(2, "0")}.webp`), 540)
      for (const q of QUESTIONS) {
        await chat(mp, q)
        await save(await mp.screenshot(), join(dir, `ring-${String(++card).padStart(2, "0")}.webp`), 540)
      }
      await mp.click("#clear-chat").catch(() => {})
      await chat(mp)
      await save(await mp.screenshot({ fullPage: true }), join(dir, "mobile-full.webp"), 432)
      continue
    }
    const h = await mp.evaluate(() => document.documentElement.scrollHeight - innerHeight)
    const stops = i === 0 ? p.ring : [0, 0.5]
    for (const f of stops) {
      await mp.evaluate((v) => window.scrollTo(0, v), Math.round(h * f))
      await wait(400)
      await save(await mp.screenshot(), join(dir, `ring-${String(++card).padStart(2, "0")}.webp`), 540)
    }
    if (i === 0) {
      await mp.evaluate(() => window.scrollTo(0, 0))
      await save(await mp.screenshot({ fullPage: true }), join(dir, "mobile-full.webp"), 432)
    }
  }
  await phone.close()

  // desktop: first screen + full page
  const desk = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })
  const dp = await desk.newPage()
  await dp.goto(p.base + p.pages[0], { waitUntil: "networkidle", timeout: 60000 })
  await settle(dp)
  if (p.chat) await chat(dp)
  await save(await dp.screenshot(), join(dir, "desktop.webp"), 1440)
  await save(await dp.screenshot({ fullPage: true }), join(dir, "desktop-full.webp"), 1280)
  await desk.close()
  console.log(`${p.id}: ${card} ring cards, desktop, desktop-full, mobile-full`)
  n += card
}
await browser.close()
console.log(`done: ${n} ring cards`)
