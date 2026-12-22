import HelixRibbonHero from "@/components/ui/helix-ribbon-hero"
import { ribbonCards, stats } from "@/content/projects"
import { site } from "@/content/site"

const BIO = "I build websites for real businesses and AI assistants that know them, then test, secure and deploy them myself."

/** "Hi, I'm Ivania": the name splits apart as a ribbon of real project screens spins through it. */
export function IntroHero() {
  return (
    <div id="intro">
      <HelixRibbonHero
        greeting="Hi, I'm"
        name={site.shortName}
        headingLabel={`Hi, I'm ${site.name}, ${site.title}`}
        projects={ribbonCards()}
        grid={false}
        screens={3}
        mark={<Mark />}
        brand={site.name}
        links={[
          { label: "Work", href: "#work" },
          { label: "AI", href: "#ai" },
          { label: "Skills", href: "#skills" },
          { label: "Experience", href: "#experience" },
        ]}
        cta={{ label: "Contact", href: "#contact" }}
        count={`( ${stats.projects} projects )`}
        bio={BIO}
        scrollHint="Scroll down"
        background="linear-gradient(rgb(0 0 0 / 0.045) 1px, transparent 1px) 0 0 / 28px 28px, linear-gradient(90deg, rgb(0 0 0 / 0.045) 1px, transparent 1px) 0 0 / 28px 28px, var(--paper) url(/texture/paper.webp) 0 0 / 900px"
        foreground="var(--ink)"
        headlineStyle={{ fontFamily: "var(--font-archivo), 'Arial Black', sans-serif", fontStretch: "125%", fontWeight: 900, letterSpacing: "-0.03em" }}
        capHeight={0.686}
        baseline={0.834}
      />
    </div>
  )
}

/** The tile beside the greeting: a red block with a cut-paper star. */
function Mark() {
  const star = Array.from({ length: 24 }, (_, i) => {
    const r = i % 2 ? 21 : 38
    const a = (i * Math.PI) / 12
    return `${(50 + r * Math.sin(a)).toFixed(1)},${(62.5 - r * Math.cos(a)).toFixed(1)}`
  }).join(" ")
  return (
    <svg viewBox="0 0 100 125" className="block h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="100" height="125" fill="var(--signal)" />
      <polygon points={star} fill="var(--paper)" className="origin-[50px_62.5px] animate-[spin_24s_linear_infinite] motion-reduce:animate-none" />
    </svg>
  )
}
