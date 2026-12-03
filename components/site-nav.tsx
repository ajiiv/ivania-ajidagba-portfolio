"use client"

import { useEffect, useState } from "react"

const LINKS = [
  { id: "work", label: "Work" },
  { id: "ai", label: "AI" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contact" },
]

/** Slim nav that slides in once the hero has scrolled away, and marks the section in view. */
export function SiteNav({ name }: { name: string }) {
  const [shown, setShown] = useState(false)
  const [active, setActive] = useState("")

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    for (const l of LINKS) {
      const el = document.getElementById(l.id)
      if (el) io.observe(el)
    }
    return () => {
      window.removeEventListener("scroll", onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-night/80 backdrop-blur-md transition-[transform,opacity] duration-300 ease-[var(--ease-out-soft)] motion-reduce:transition-none " +
        (shown ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0")
      }
      inert={!shown}
    >
      <nav aria-label="Sections" className="mx-auto flex h-14 max-w-[var(--content)] items-center gap-6 px-[var(--gutter)] text-sm">
        <a href="#top" className="mr-auto font-semibold tracking-[-0.01em] text-foreground">
          {name}
        </a>
        <ul className="hidden gap-5 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={"relative py-1 transition-colors duration-200 " + (active === l.id ? "text-foreground" : "text-mist hover:text-foreground")}
              >
                {l.label}
                <span
                  aria-hidden="true"
                  className={"absolute inset-x-0 -bottom-0.5 h-px origin-left bg-iris transition-transform duration-300 ease-[var(--ease-out-soft)] " + (active === l.id ? "scale-x-100" : "scale-x-0")}
                />
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="rounded-full bg-iris px-4 py-1.5 font-semibold text-white transition-colors hover:bg-[#7a58ff] md:hidden">
          Contact
        </a>
      </nav>
    </header>
  )
}
