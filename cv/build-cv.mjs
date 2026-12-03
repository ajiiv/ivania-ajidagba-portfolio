// Builds the CV in three formats from cv/cv-data.mjs:
//   cv/Ivania_Ajidagba_CV.md, .docx, .pdf  (and copies the .pdf/.docx to public/cv/ for download)
// Run: node cv/build-cv.mjs
// ATS-friendly: one column, real text, standard headings, no tables or images.
import { writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs"
import { Document, Packer, Paragraph, TextRun, AlignmentType, BorderStyle } from "docx"
import { chromium } from "playwright-core"
import { cv } from "./cv-data.mjs"

const BASE = "cv/Ivania_Ajidagba_CV"

// ---------- Markdown ----------
const md = [
  `# ${cv.name}`,
  `**${cv.title}**`,
  "",
  cv.contact.join(" · "),
  "",
  "## Profile",
  cv.summary,
  "",
  "## Technical skills",
  ...cv.skills.map(([k, v]) => `- **${k}:** ${v}`),
  "",
  "## Experience",
  ...cv.experience.flatMap((r) => [
    `### ${r.title}`,
    `${r.org}${r.when ? ` · ${r.when}` : ""}`,
    "",
    ...r.points.map((p) => `- ${p}`),
    "",
  ]),
  "## Projects",
  ...cv.projects.map(([k, v]) => `- **${k}:** ${v}`),
  "",
  "## Education",
  ...cv.education.map(([d, s, w]) => `- **${d}**, ${s}, ${w}`),
  "",
  `*${cv.footer}*`,
  "",
].join("\n")
writeFileSync(`${BASE}.md`, md)

// ---------- DOCX ----------
const FONT = "Calibri"
const INK = "17131C"
const ACCENT = "5B3FD6"
const run = (text, o = {}) => new TextRun({ text, font: FONT, size: o.size ?? 21, bold: o.bold, italics: o.italics, color: o.color ?? INK })
const heading = (text) =>
  new Paragraph({
    spacing: { before: 260, after: 100 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "BBB5C2", space: 2 } },
    children: [run(text.toUpperCase(), { bold: true, size: 22, color: ACCENT })],
  })
const bullet = (text) => new Paragraph({ bullet: { level: 0 }, spacing: { after: 60 }, children: [run(text)] })

const doc = new Document({
  creator: cv.name,
  title: `${cv.name} CV`,
  styles: { default: { document: { run: { font: FONT, size: 21 } } } },
  sections: [
    {
      properties: { page: { margin: { top: 900, bottom: 900, left: 1000, right: 1000 } } },
      children: [
        new Paragraph({ children: [run(cv.name, { bold: true, size: 40 })] }),
        new Paragraph({ spacing: { after: 60 }, children: [run(cv.title, { size: 24, color: ACCENT, bold: true })] }),
        new Paragraph({ spacing: { after: 120 }, children: [run(cv.contact.join("  |  "), { size: 19 })] }),
        heading("Profile"),
        new Paragraph({ children: [run(cv.summary)] }),
        heading("Technical skills"),
        ...cv.skills.map(([k, v]) => new Paragraph({ spacing: { after: 60 }, children: [run(`${k}: `, { bold: true }), run(v)] })),
        heading("Experience"),
        ...cv.experience.flatMap((r) => [
          new Paragraph({ spacing: { before: 140 }, children: [run(r.title, { bold: true, size: 22 })] }),
          new Paragraph({ spacing: { after: 60 }, children: [run(r.org + (r.when ? `  |  ${r.when}` : ""), { italics: true })] }),
          ...r.points.map(bullet),
        ]),
        heading("Projects"),
        ...cv.projects.map(([k, v]) => new Paragraph({ spacing: { after: 60 }, children: [run(`${k}: `, { bold: true }), run(v)] })),
        heading("Education"),
        ...cv.education.map(([d, s, w]) => new Paragraph({ children: [run(d, { bold: true }), run(`, ${s}, ${w}`)] })),
        new Paragraph({ spacing: { before: 240 }, alignment: AlignmentType.LEFT, children: [run(cv.footer, { italics: true })] }),
      ],
    },
  ],
})
writeFileSync(`${BASE}.docx`, await Packer.toBuffer(doc))

// ---------- PDF (HTML printed by Edge/Chrome) ----------
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(cv.name)} CV</title><style>
@page{size:A4;margin:16mm 17mm}
body{font:10.2pt/1.45 Calibri,"Segoe UI",Arial,sans-serif;color:#17131c;margin:0}
h1{font-size:22pt;margin:0;letter-spacing:-.01em}
.t{color:#5b3fd6;font-weight:700;font-size:12pt;margin:2px 0 4px}
.c{font-size:9.5pt;color:#4a4352;margin-bottom:6px}
h2{font-size:10.5pt;letter-spacing:.06em;text-transform:uppercase;color:#5b3fd6;border-bottom:1px solid #bbb5c2;padding-bottom:2px;margin:14px 0 6px}
h3{font-size:10.8pt;margin:9px 0 0}
.o{font-style:italic;color:#4a4352;margin-bottom:3px}
ul{margin:2px 0 0;padding-left:16px}li{margin:0 0 3px}
p{margin:0 0 4px}b{font-weight:700}
.f{margin-top:12px;font-style:italic}
</style></head><body>
<h1>${esc(cv.name)}</h1><div class="t">${esc(cv.title)}</div><div class="c">${cv.contact.map(esc).join(" &nbsp;|&nbsp; ")}</div>
<h2>Profile</h2><p>${esc(cv.summary)}</p>
<h2>Technical skills</h2>${cv.skills.map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join("")}
<h2>Experience</h2>${cv.experience
  .map((r) => `<h3>${esc(r.title)}</h3><div class="o">${esc(r.org)}${r.when ? " &nbsp;|&nbsp; " + esc(r.when) : ""}</div><ul>${r.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`)
  .join("")}
<h2>Projects</h2>${cv.projects.map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join("")}
<h2>Education</h2>${cv.education.map(([d, s, w]) => `<p><b>${esc(d)}</b>, ${esc(s)}, ${esc(w)}</p>`).join("")}
<p class="f">${esc(cv.footer)}</p>
</body></html>`

const exe = [process.env.BROWSER, "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe"].find(
  (p) => p && existsSync(p),
)
const browser = await chromium.launch({ executablePath: exe })
const page = await browser.newPage()
await page.setContent(html, { waitUntil: "load" })
await page.pdf({ path: `${BASE}.pdf`, format: "A4", printBackground: true, preferCSSPageSize: true })
await browser.close()

mkdirSync("public/cv", { recursive: true })
copyFileSync(`${BASE}.pdf`, "public/cv/Ivania_Ajidagba_CV.pdf")
copyFileSync(`${BASE}.docx`, "public/cv/Ivania_Ajidagba_CV.docx")
console.log("CV written: .md .docx .pdf (+ public/cv copies)")
