import type { ReactNode } from "react"
import { site } from "@/content/site"

const ICONS: Record<string, ReactNode> = {
  whatsapp: (
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
  ),
  email: (
    <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2.3V17h16V7.3l-7.4 5.6a1 1 0 0 1-1.2 0L4 7.3ZM5.6 7l6.4 4.8L18.4 7H5.6Z" />
  ),
  github: (
    <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .6 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
  ),
  instagram: (
    <path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21.9 8.2c-.1-1.6-.4-3-1.6-4.2-1.2-1.1-2.6-1.5-4.2-1.6-1.6-.1-6.6-.1-8.2 0-1.6.1-3 .4-4.2 1.6S2.2 6.6 2.1 8.2c-.1 1.6-.1 6.6 0 8.2.1 1.6.4 3 1.6 4.2 1.2 1.2 2.6 1.5 4.2 1.6 1.6.1 6.6.1 8.2 0 1.6-.1 3-.4 4.2-1.6 1.2-1.2 1.5-2.6 1.6-4.2.1-1.6.1-6.6 0-8.2Zm-2.1 10a3.3 3.3 0 0 1-1.9 1.9c-1.3.5-4.4.4-5.9.4s-4.6.1-5.9-.4a3.3 3.3 0 0 1-1.9-1.9c-.5-1.3-.4-4.4-.4-5.9s-.1-4.6.4-5.9a3.3 3.3 0 0 1 1.9-1.9c1.3-.5 4.4-.4 5.9-.4s4.6-.1 5.9.4a3.3 3.3 0 0 1 1.9 1.9c.5 1.3.4 4.4.4 5.9s.1 4.6-.4 5.9Z" />
  ),
}

const LINKS = [
  { key: "whatsapp", label: `WhatsApp ${site.phoneDisplay}`, href: site.whatsapp, primary: true },
  { key: "email", label: `Email ${site.email}`, href: `mailto:${site.email}` },
  { key: "github", label: "GitHub", href: site.github },
  { key: "instagram", label: "Instagram", href: site.instagram },
]

/** Contact platforms as icon buttons. Each has an accessible name and a hover label. */
export function ContactIcons() {
  return (
    <ul className="flex flex-wrap gap-3">
      {LINKS.map((l) => {
        const external = l.href.startsWith("http")
        return (
          <li key={l.key}>
            <a
              href={l.href}
              aria-label={l.label}
              title={l.label}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className={
                "group relative inline-grid size-14 place-items-center rounded-full transition-[transform,background-color,border-color] duration-200 ease-[var(--ease-out-soft)] active:scale-[0.95] " +
                (l.primary ? "bg-signal text-white hover:bg-[#b80f17]" : "border border-white/20 hover:border-white/40 hover:bg-white/5")
              }
            >
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
                {ICONS[l.key]}
              </svg>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
