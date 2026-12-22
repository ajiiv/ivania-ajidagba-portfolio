"use client"

import Image from "next/image"
import { useState } from "react"
import { HeroCarousel } from "@/components/ui/hero-carousel"
import { ProjectOverview } from "@/components/project-overview"
import type { Project } from "@/content/projects"

/** The work: a full-bleed filmstrip picks the project, and its overview sits underneath. */
export function WorkCarousel({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0)
  const p = projects[index]

  return (
    <>
      <div className="h-svh min-h-[34rem] lg:[--hc-inset:88px]">
        <HeroCarousel
          index={index}
          onIndexChange={setIndex}
          label="Selected work"
          brand="Selected work"
          autoplay={false}
          items={projects.map((x) => ({
            id: x.slug,
            title: x.poster,
            image: x.ring[x.slug === "chatbuddy" ? 1 : 0],
            backdrop: x.desktop,
            credit: x.kind,
            meta: [x.status, x.stack.slice(0, 2).join(" + ")],
            accent: x.accent,
          }))}
        />
      </div>
      <div className="texture-paper px-[var(--gutter)] py-[clamp(56px,8vw,112px)] text-ink lg:pl-[calc(var(--gutter)+88px)]">
        <div
          key={p.slug}
          aria-live="polite"
          className="mx-auto grid max-w-[var(--content)] animate-in gap-10 fade-in slide-in-from-bottom-2 duration-500 ease-[var(--ease-out-soft)] motion-reduce:animate-none lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start"
        >
          <div className="border-[10px] border-white bg-white shadow-[0_24px_50px_-24px_rgb(0_0_0/0.5)] lg:sticky lg:top-24 lg:-rotate-1">
            <Image src={p.desktop} alt={`${p.name}, first screen`} width={1440} height={900} sizes="(min-width: 1024px) 600px, 100vw" className="h-auto w-full" />
          </div>
          <ProjectOverview p={p} />
        </div>
      </div>
    </>
  )
}
