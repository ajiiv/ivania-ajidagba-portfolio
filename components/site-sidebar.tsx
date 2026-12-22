"use client"

import { useEffect, useState } from "react"
import { Boxes, Cpu, Layers, Mail, Send, Sparkles, UserRound, Wrench } from "lucide-react"
import { LiquidGlassExpandableSidebar, type GlassNavGroup, type GlassNavItem } from "@/components/ui/liquid-glass-expandable-sidebar"
import { usePastHero } from "@/lib/use-past-hero"
import type { Project } from "@/content/projects"

/**
 * The site's navigation, as a glass rail fixed to the left on desktop.
 *
 * The sidebar is a workspace component, so a few things are adapted here rather than in it:
 * - Its links are page sections, not routes. onNavigate scrolls smoothly and updates the hash
 *   without a navigation, so the scroll-driven sections are not jumped past.
 * - activeId comes from the same scroll-spy the old top nav used, so the selection light tracks
 *   the section in view.
 * - It starts collapsed to the 68px icon rail. Expanded it is 260px, which on a phone would cover
 *   most of the screen, so the small-screen nav stays the top bar in site-nav.tsx.
 */
const SECTIONS = ["work", "ai", "process", "skills", "experience", "contact"] as const

export function SiteSidebar({ name, projects }: { name: string; projects: Project[] }) {
  const [activeId, setActiveId] = useState("")
  const shown = usePastHero()

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActiveId(e.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    for (const id of SECTIONS) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])

  const projectChildren: GlassNavItem[] = projects.map((p) => ({
    id: `project-${p.slug}`,
    href: "#work",
    label: p.name,
    icon: <Boxes />,
  }))

  const groups: GlassNavGroup[] = [
    {
      label: "The work",
      items: [
        { id: "work", href: "#work", label: "Selected work", icon: <Layers />, children: projectChildren },
        { id: "ai", href: "#ai", label: "Building with AI", icon: <Sparkles /> },
        { id: "process", href: "#process", label: "How I ship", icon: <Wrench /> },
      ],
    },
    {
      label: "Background",
      items: [
        { id: "skills", href: "#skills", label: "Skills", icon: <Cpu /> },
        { id: "experience", href: "#experience", label: "Experience", icon: <UserRound /> },
        { id: "contact", href: "#contact", label: "Contact", icon: <Mail /> },
      ],
    },
  ]

  const onNavigate = (item: GlassNavItem, event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.querySelector(item.href)
    if (!target) return
    event.preventDefault()
    target.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    })
    history.replaceState(null, "", item.href)
  }

  return (
    <div
      inert={!shown}
      className={
        "pointer-events-none fixed inset-y-0 left-4 z-50 hidden items-center transition-[transform,opacity] duration-300 ease-[var(--ease-out-soft)] motion-reduce:transition-none lg:flex " +
        (shown ? "" : "-translate-x-24 opacity-0")
      }
    >
      <div className={shown ? "pointer-events-auto" : ""}>
        <LiquidGlassExpandableSidebar
          groups={groups}
          brand={name}
          brandDetail="Web Developer & DevOps"
          brandIcon={<Send />}
          defaultExpanded={false}
          activeId={activeId}
          onNavigate={onNavigate}
          selectionLight={0.9}
          glass={{ blur: 3, edge: 0.85, distortion: 20 }}
        />
      </div>
    </div>
  )
}
