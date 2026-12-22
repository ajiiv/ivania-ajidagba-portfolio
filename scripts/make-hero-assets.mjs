// Builds the derived images the redesign uses, from files already in public/work:
//   node scripts/make-hero-assets.mjs
// - public/work/<slug>/ribbon-NN.webp : 3:2 crops for the hero's helix ribbon
// - public/texture/paper.webp, paper-dark.webp : crumpled paper, drawn from SVG noise
import { chromium } from "playwright-core"
import sharp from "sharp"
import { existsSync, mkdirSync } from "node:fs"

// Fractions of the full-page desktop capture where each extra crop starts.
const CROPS = { "lash-by-rita": [0.2, 0.5], kcal: [0.12, 0.3], "nova-space-interiors": [0.2, 0.45], chatbuddy: [], clipforge: [0.4] }

for (const [slug, stops] of Object.entries(CROPS)) {
  const dir = `public/work/${slug}`
  const out = (i) => `${dir}/ribbon-${String(i).padStart(2, "0")}.webp`
  await sharp(`${dir}/desktop.webp`).resize(960, 640, { fit: "cover", position: "top" }).webp({ quality: 74 }).toFile(out(1))
  const full = `${dir}/desktop-full.webp`
  const { width, height } = await sharp(full).metadata()
  const h = Math.round(width / 1.5)
  for (const [i, f] of stops.entries())
    await sharp(full).extract({ left: 0, top: Math.min(Math.round(height * f), height - h), width, height: h }).resize(960, 640).webp({ quality: 74 }).toFile(out(i + 2))
}

const executablePath = [process.env.BROWSER, "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe"].find((p) => p && existsSync(p))
const browser = await chromium.launch({ executablePath })
const page = await browser.newPage({ viewport: { width: 1200, height: 1200 } })
mkdirSync("public/texture", { recursive: true })
const paper = async (file, base, blend, opacity) => {
  await page.setContent(`<body style="margin:0;background:${base}"><svg width="1200" height="1200" style="display:block;mix-blend-mode:${blend};opacity:${opacity}">
    <filter id="c" x="0" y="0" width="100%" height="100%"><feTurbulence type="turbulence" baseFrequency=".0042" numOctaves="4" seed="11" stitchTiles="stitch"/>
    <feDiffuseLighting surfaceScale="16" lighting-color="#fff" diffuseConstant="1"><feDistantLight azimuth="50" elevation="58"/></feDiffuseLighting></filter>
    <rect width="1200" height="1200" filter="url(#c)"/></svg></body>`)
  await sharp(await page.screenshot()).webp({ quality: 60 }).toFile(`public/texture/${file}.webp`)
}
await paper("paper", "#e9e9e7", "multiply", 0.3)
await paper("paper-dark", "#151515", "overlay", 0.55)
await browser.close()
