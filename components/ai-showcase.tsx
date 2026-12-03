import Image from "next/image"
import type { Project } from "@/content/projects"

/**
 * The two AI projects shown as real screens with a short "how it works",
 * instead of a simulated chat. ChatBuddy gets a phone frame (it lives in a chat
 * window), ClipForge a browser frame.
 */
export function AiShowcase({ chatbuddy, clipforge }: { chatbuddy: Project; clipforge: Project }) {
  return (
    <div className="mt-12 grid gap-16 lg:gap-24">
      <Row
        project={chatbuddy}
        steps={[
          ["Reads the site", "Crawls up to 3,000 pages, including products, prices and stock."],
          ["Finds the answer", "Search picks the best passages for each question."],
          ["Replies with a link", "Answers through the Claude API and links the page it came from."],
        ]}
        link={{ href: chatbuddy.repo!, label: "ChatBuddy on GitHub" }}
        media={
          <div className="mx-auto w-[min(300px,78vw)] rounded-[2.4rem] border border-white/12 bg-[#0b090e] p-2.5 shadow-[0_30px_80px_-30px_rgba(139,108,255,0.45)]">
            <div className="overflow-hidden rounded-[1.9rem]">
              <Image src="/work/chatbuddy/ring-02.webp" alt="ChatBuddy answering a delivery question for an online shop, with a link to the shipping page" width={540} height={960} sizes="300px" className="h-auto w-full" />
            </div>
          </div>
        }
      />
      <Row
        flip
        project={clipforge}
        steps={[
          ["Transcribes", "Word-by-word transcript and shot changes for every recording."],
          ["Picks the moments", "The Claude API finds the strongest standalone moments."],
          ["Renders clips", "Vertical clips with captions and framing, approved before export."],
        ]}
        link={clipforge.live ? { href: clipforge.live, label: "ClipForge" } : undefined}
        media={
          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0b090e] shadow-[0_30px_80px_-30px_rgba(255,107,71,0.35)]">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-white/20" />
              <span className="size-2.5 rounded-full bg-white/20" />
              <span className="size-2.5 rounded-full bg-white/20" />
            </div>
            <Image src={clipforge.desktop} alt="ClipForge home page: long videos in, short clips out" width={1440} height={900} sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full" />
          </div>
        }
      />
    </div>
  )
}

function Row({
  project,
  steps,
  media,
  link,
  flip,
}: {
  project: Project
  steps: [string, string][]
  media: React.ReactNode
  link?: { href: string; label: string }
  flip?: boolean
}) {
  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={flip ? "lg:order-2" : ""}>{media}</div>
      <div className={flip ? "lg:order-1" : ""}>
        <p className="font-mono text-sm text-iris">
          {project.kind} · {project.role.replace(/^Collaborator:\s*/i, "").replace(/^./, (c) => c.toUpperCase())}
        </p>
        <h3 className="mt-2 text-[clamp(26px,3vw,36px)] font-bold tracking-[-0.02em]">{project.name}</h3>
        <p className="mt-3 max-w-[52ch] text-[17px] leading-relaxed text-foreground/80">{project.oneLiner}</p>
        <ol className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="bg-night-2 p-4">
              <span className="font-mono text-xs text-mist">0{i + 1}</span>
              <p className="mt-1 font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-relaxed text-mist">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span key={s} className="rounded-full border border-white/12 px-3 py-1 font-mono text-xs text-foreground/75">
              {s}
            </span>
          ))}
        </p>
        {link && (
          <a className="mt-6 inline-block text-[15px] font-semibold underline decoration-iris underline-offset-4 hover:text-iris" href={link.href} target="_blank" rel="noreferrer">
            {link.label} ↗
          </a>
        )}
      </div>
    </article>
  )
}
