import type { CSSProperties, ReactNode } from "react"
import { HaloRingHero } from "@/components/ui/halo-ring-hero"
import { AiShowcase } from "@/components/ai-showcase"
import { WorkExplorer } from "@/components/work-explorer"
import { ContactIcons } from "@/components/contact-icons"
import { ContactForm } from "@/components/contact-form"
import { SiteNav } from "@/components/site-nav"
import { SlatShutterHero } from "@/components/ui/slat-shutter-hero"
import { ShipDeal } from "@/components/ship-deal"
import { WorkDeal } from "@/components/work-deal"
import { projects, ringCards, stats } from "@/content/projects"
import { education, shipSteps, skillGroups } from "@/content/profile"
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

      {/* The hero's second beat: the ring's screens deal back out, one card per project. */}
      <section id="work">
        <h2 className="sr-only">Selected work</h2>
        <WorkDeal projects={projects} />
      </section>

      <Band tone="paper">
        <Heading title="A closer look" intro="What each project is about, with real screenshots. Drag the stack to move between them." />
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

      <section id="process">
        <h2 className="sr-only">How I ship</h2>
        <ShipDeal steps={shipSteps} />
      </section>

      <Band id="skills" tone="paper">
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

      <div id="experience">
        <h2 className="sr-only">Experience</h2>
        <SlatShutterHero
          coverSrc="/hero/sky.webp"
          revealSrc="/work/lash-by-rita/desktop.webp"
          kicker="Earlier · Duniate Culture, Nigeria · Indigo Jerseys, USA"
          coverTitle={["Social media manager", "& content creator"]}
          revealKicker="2025 – present · Self-employed"
          revealTitle={["Freelance web developer", "& DevOps practitioner"]}
          caption={`${education.degree}, ${education.school}, ${education.when}`}
        />
      </div>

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

function Band({ id, tone = "night", flush, children }: { id?: string; tone?: "night" | "night-2" | "paper"; flush?: boolean; children: ReactNode }) {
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
