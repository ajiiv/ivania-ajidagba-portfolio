import Image from "next/image"
import type { CSSProperties } from "react"
import { HaloRingHero } from "@/components/ui/halo-ring-hero"
import { projects, ringCards, stats } from "@/content/projects"
import { site } from "@/content/site"

const heroFonts = {
  "--hrh-display": "var(--font-geist-sans), system-ui, sans-serif",
  "--hrh-mono": "var(--font-geist-mono), ui-monospace, monospace",
} as CSSProperties

export default function Home() {
  return (
    <main>
      <div style={heroFonts}>
        <HaloRingHero
          name={site.shortName}
          nameSuffix=" Ajidagba"
          cards={ringCards()}
          sky="/hero/sky.webp"
          loadingLabel="Loading my work"
          links={[
            { label: "Work", href: "#work" },
            { label: "Contact", href: "#contact" },
          ]}
          headline={[
            [
              { text: "I build " },
              { text: "websites", underline: true },
              { text: " for real businesses and " },
              { text: "AI assistants", underline: true },
              { text: " that know them." },
            ],
            [
              { text: "Then I " },
              { text: "test", underline: true },
              { text: ", " },
              { text: "secure", underline: true },
              { text: " and " },
              { text: "deploy", underline: true },
              { text: " them myself." },
            ],
          ]}
          stats={[
            { value: stats.projects, label: "Projects" },
            { value: stats.live, label: "Live sites" },
            { value: stats.ai, label: "AI projects" },
          ]}
        />
      </div>

      <section id="work" className="bg-paper text-ink px-[var(--gutter)] py-[clamp(56px,8vw,112px)]">
        <div className="mx-auto max-w-[var(--content)]">
          <h2 className="text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.05] tracking-[-0.02em]">Selected work</h2>
          <p className="mt-3 max-w-[60ch] text-[17px] text-ink/70">
            Every screen on this page is a real screenshot of the project.
          </p>

          <div className="mt-12 grid gap-16">
            {projects.map((p) => (
              <article key={p.slug} className="grid items-center gap-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
                <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_30px_60px_-40px_rgb(23_19_28/0.5)]">
                  <div className="flex h-8 items-center gap-1.5 border-b border-ink/10 bg-[#efebf2] px-3">
                    <i className="size-2 rounded-full bg-ink/15" />
                    <i className="size-2 rounded-full bg-ink/15" />
                    <i className="size-2 rounded-full bg-ink/15" />
                    <span className="ml-2 truncate font-mono text-xs text-ink/55">
                      {p.live ? p.live.replace("https://", "") : `${p.slug} (local demo)`}
                    </span>
                  </div>
                  <Image src={p.desktop} alt={`${p.name} home screen`} width={1440} height={900} className="h-auto w-full" />
                </div>
                <div>
                  <p className="text-sm font-medium text-iris-deep">
                    {p.kind} · {p.status}
                  </p>
                  <h3 className="mt-1 text-[clamp(26px,2.8vw,34px)] font-bold leading-tight tracking-[-0.02em]">{p.name}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-ink/80">{p.oneLiner}</p>
                  <p className="mt-3 text-[15px] text-ink/60">{p.role}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-full border border-ink/15 px-3 py-1 font-mono text-xs text-ink/70">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-4 text-[15px] font-semibold">
                    {p.live && (
                      <a className="underline decoration-iris underline-offset-4 hover:text-iris-deep" href={p.live} target="_blank" rel="noreferrer">
                        Visit live site ↗
                      </a>
                    )}
                    {p.repo && (
                      <a className="underline decoration-ink/30 underline-offset-4 hover:text-iris-deep" href={p.repo} target="_blank" rel="noreferrer">
                        Code on GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-[var(--gutter)] py-[clamp(56px,8vw,112px)]">
        <div className="mx-auto max-w-[var(--content)]">
          <h2 className="text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.05] tracking-[-0.02em]">Let&apos;s build something</h2>
          <p className="mt-3 max-w-[56ch] text-[17px] text-mist">
            Available for freelance, contract or full-time work. The quickest way to reach me is WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-iris px-5 font-semibold text-white transition-[transform,background-color] duration-200 ease-[var(--ease-out-soft)] hover:bg-[#7a58ff] active:scale-[0.97]">
              <WhatsAppIcon /> WhatsApp {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 font-semibold transition-colors hover:bg-white/5">
              {site.email}
            </a>
            <a href={site.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 font-semibold transition-colors hover:bg-white/5">
              GitHub
            </a>
            <a href={site.instagram} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 font-semibold transition-colors hover:bg-white/5">
              Instagram
            </a>
          </div>
          <p className="mt-16 text-sm text-mist">
            © 2026 {site.name} · {site.location}
          </p>
        </div>
      </section>
    </main>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  )
}
