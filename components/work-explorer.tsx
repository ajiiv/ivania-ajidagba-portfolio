"use client"

import Image from "next/image"
import { useCallback, useState, type CSSProperties } from "react"
import CaseStackScroll from "@/components/ui/case-stack-scroll"
import { ProjectOverview } from "@/components/project-overview"
import type { Project } from "@/content/projects"

// Case Stack reads the theme through these variables; scope them to "paper".
const paperTheme = {
  "--color-background": "var(--paper)",
  "--color-foreground": "var(--ink)",
  "--color-primary": "var(--iris)",
  "--cs-font": "var(--font-geist-sans), system-ui, sans-serif",
  "--cs-mono": "var(--font-geist-mono), ui-monospace, monospace",
} as CSSProperties

export function WorkExplorer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0)
  const onFront = useCallback((i: number) => setActive(i), [])
  const p = projects[active] ?? projects[0]

  return (
    <>
      {/* Laptop and up: the stack picks the project, the overview follows it */}
      <div className="hidden gap-10 lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start">
        <div className="sticky top-24 overflow-hidden rounded-3xl border border-ink/10" style={paperTheme}>
          <CaseStackScroll
            cards={projects.map((x) => ({ title: x.name, category: x.kind, image: x.desktop }))}
            height="560px"
            fontHref={null}
            tagline={["Drag the stack", "or use the arrow keys."]}
            ctaLabel="Work with me"
            ctaHref="#contact"
            countLabel="projects"
            cursorLabel="Overview"
            onFrontChange={onFront}
            onSelect={(_, i) => setActive(i)}
          />
        </div>
        <div key={p.slug} className="animate-in fade-in slide-in-from-bottom-2 duration-500 ease-[var(--ease-out-soft)] motion-reduce:animate-none" aria-live="polite">
          <ProjectOverview p={p} />
        </div>
      </div>

      {/* Phones and tablets: one card per project */}
      <div className="grid gap-14 lg:hidden">
        {projects.map((x) => (
          <article key={x.slug}>
            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
              <Image src={x.desktop} alt={`${x.name}, first screen`} width={1440} height={900} sizes="100vw" className="h-auto w-full" />
            </div>
            <div className="mt-5">
              <ProjectOverview p={x} />
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
