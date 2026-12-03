import type { CSSProperties, ReactNode } from "react"
import { HaloRingHero } from "@/components/ui/halo-ring-hero"
import { AiShowcase } from "@/components/ai-showcase"
import { WorkExplorer } from "@/components/work-explorer"
import { ContactIcons } from "@/components/contact-icons"
import { ContactForm } from "@/components/contact-form"
import { SiteNav } from "@/components/site-nav"
import { projects, ringCards, stats } from "@/content/projects"
import { education, experience, shipSteps, skillGroups } from "@/content/profile"
import { site } from "@/content/site"

const heroFonts = {
  "--hrh-display": "var(--font-geist-sans), system-ui, sans-serif",
  "--hrh-mono": "var(--font-geist-mono), ui-monospace, monospace",
} as CSSProperties

const chatbuddy = projects.find((p) => p.slug === "chatbuddy")!
const clipforge = projects.find((p) => p.slug === "clipforge")!

export default function Home() {
  return (
    <main id="top">
      <SiteNav name={site.name} />
      <div style={heroFonts}>
        <HaloRingHero
          name={site.shortName}
          nameSuffix=" Ajidagba"
          cards={ringCards()}
          sky="/hero/sky.webp"
          loadingLabel="Loading my work"
          links={[
            { label: "Work", href: "#work" },
            { label: "AI", href: "#ai" },
            { label: "Skills", href: "#skills" },
            { label: "Experience", href: "#experience" },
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

      <Band id="work" tone="paper">
        <Heading title="Selected work" intro="What each project is about, with real screenshots. Drag the stack to move between them." />
        <div className="mt-10">
          <WorkExplorer projects={projects} />
        </div>
      </Band>

      <Band id="ai">
        <Heading
          title="Building with AI"
          intro="Two AI products, shown as they really look. I build with AI tools like Claude Code every day, and I review, test and deploy what they help me write."
        />
        <AiShowcase chatbuddy={chatbuddy} clipforge={clipforge} />
      </Band>

      <Band id="process" tone="paper">
        <Heading title="How I ship" intro="The same five steps on every project, from first layout to live site." />
        <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-5">
          {shipSteps.map((s, i) => (
            <li key={s.title} className="bg-paper p-6">
              <span className="font-mono text-sm text-iris-deep">Step {i + 1}</span>
              <h3 className="mt-2 text-xl font-bold tracking-[-0.01em]">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band id="skills" tone="paper" flush>
        <Heading title="Skills, with the proof" intro="No percentage bars. Each group says where you can see it in my work." />
        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => (
            <section key={g.title} className="border-t-2 border-ink pt-4">
              <h3 className="text-lg font-bold">{g.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li key={s} className="rounded-full bg-white px-3 py-1 text-sm text-ink/85 ring-1 ring-ink/10">
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-ink/60">{g.evidence}</p>
            </section>
          ))}
        </div>
      </Band>

      <Band id="experience">
        <Heading title="Experience" />
        <ol className="mt-10 grid gap-10">
          {experience.map((r) => (
            <li key={r.title} className="grid gap-2 border-t border-border pt-6 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-10">
              <p className="font-mono text-sm text-mist">{r.when}</p>
              <div>
                <h3 className="text-xl font-bold tracking-[-0.01em]">{r.title}</h3>
                <p className="text-[15px] text-mist">{r.org}</p>
                <ul className="mt-3 grid max-w-[70ch] gap-1.5 text-[16px] leading-relaxed text-foreground/85">
                  {r.points.map((pt) => (
                    <li key={pt} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-iris">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
          <li className="grid gap-2 border-t border-border pt-6 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-10">
            <p className="font-mono text-sm text-mist">{education.when}</p>
            <div>
              <h3 className="text-xl font-bold tracking-[-0.01em]">{education.degree}</h3>
              <p className="text-[15px] text-mist">{education.school}</p>
            </div>
          </li>
        </ol>
      </Band>

      <Band id="contact" tone="night-2">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <Heading title="Let's build something" intro="Available for freelance, contract or full-time work. The quickest way to reach me is WhatsApp." />
            <div className="mt-8">
              <ContactIcons />
            </div>
            <p className="mt-6 grid gap-1 font-mono text-sm text-mist">
              <span>{site.phoneDisplay} · WhatsApp</span>
              <span>{site.email}</span>
            </p>
          </div>
          <ContactForm />
        </div>
        <p className="mt-16 text-sm text-mist">
          © 2026 {site.name} · {site.location}
        </p>
      </Band>
    </main>
  )
}

function Band({ id, tone = "night", flush, children }: { id: string; tone?: "night" | "night-2" | "paper"; flush?: boolean; children: ReactNode }) {
  const toneClass = tone === "paper" ? "bg-paper text-ink" : tone === "night-2" ? "bg-night-2" : "bg-night"
  return (
    <section id={id} className={`${toneClass} px-[var(--gutter)] ${flush ? "pb-[clamp(56px,8vw,112px)] pt-4" : "py-[clamp(56px,8vw,112px)]"}`}>
      <div className="mx-auto max-w-[var(--content)]">{children}</div>
    </section>
  )
}

function Heading({ title, intro }: { title: string; intro?: string }) {
  return (
    <>
      <h2 className="text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.05] tracking-[-0.02em] text-balance">{title}</h2>
      {intro && <p className="mt-3 max-w-[60ch] text-[17px] opacity-75">{intro}</p>}
    </>
  )
}
