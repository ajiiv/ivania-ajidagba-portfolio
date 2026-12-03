// Single source of truth for every project shown on the portfolio.
// Facts here are confirmed by Ivania or verified in the project's repo.
// Do not add claims (clients, numbers, outcomes) that are not confirmed.

export type ProjectKind = "Client work" | "Personal project" | "Collaboration"
export type ProjectCategory = "Web" | "AI" | "DevOps"
export type ProjectStatus = "Live" | "Live (demo mode)" | "In progress"

export type Project = {
  slug: string
  name: string
  /** One plain sentence: what it is and what it does. */
  oneLiner: string
  kind: ProjectKind
  role: string
  categories: ProjectCategory[]
  status: ProjectStatus
  stack: string[]
  live?: string
  repo?: string
  /** Portrait phone screens used in the Halo Ring hero. */
  ring: string[]
  desktop: string
  desktopFull: string
  mobileFull: string
}

const shots = (slug: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/work/${slug}/ring-${String(i + 1).padStart(2, "0")}.webp`)

const media = (slug: string) => ({
  desktop: `/work/${slug}/desktop.webp`,
  desktopFull: `/work/${slug}/desktop-full.webp`,
  mobileFull: `/work/${slug}/mobile-full.webp`,
})

export const projects: Project[] = [
  {
    slug: "lash-by-rita",
    name: "Lash by Rita",
    oneLiner:
      "A booking website for a lash business in Bingham and Kaduna. Clients choose a set, a day and a time, and each booking lands in Rita's password-protected admin page.",
    kind: "Client work",
    role: "Designed, built and deployed for a paying client",
    categories: ["Web", "DevOps"],
    status: "Live",
    stack: ["Python", "FastAPI", "PostgreSQL", "Supabase", "Vercel", "pytest"],
    live: "https://lash-by-rita.vercel.app",
    repo: "https://github.com/ajiiv/lash-by-rita",
    ring: shots("lash-by-rita", 6),
    ...media("lash-by-rita"),
  },
  {
    slug: "nestwell-realty",
    name: "Nestwell Realty",
    oneLiner:
      "A real estate website for a fictional agency. Visitors search and filter listings, browse property galleries and maps, and send enquiries that are saved to a database.",
    kind: "Personal project",
    role: "Designed, built and deployed",
    categories: ["Web", "DevOps"],
    status: "Live",
    stack: ["JavaScript", "Node.js", "Express", "Supabase", "PostgreSQL", "Vercel"],
    live: "https://nestwell-realty.vercel.app",
    repo: "https://github.com/ajiiv/nestwell-realty",
    ring: shots("nestwell-realty", 7),
    ...media("nestwell-realty"),
  },
  {
    slug: "chatbuddy",
    name: "ChatBuddy",
    oneLiner:
      "An AI assistant that connects to a real website, reads its pages and products, and answers visitors' questions with links back to the right page.",
    kind: "Personal project",
    role: "Designed and built",
    categories: ["AI", "Web"],
    status: "Live (demo mode)",
    stack: ["JavaScript", "Node.js", "Express", "Claude API", "Web crawler", "Search (BM25)"],
    repo: "https://github.com/ajiiv/Chat-buddy-",
    ring: shots("chatbuddy", 4),
    ...media("chatbuddy"),
  },
  {
    slug: "clipforge",
    name: "ClipForge",
    oneLiner:
      "A tool that turns long videos into short vertical clips. It transcribes the recording, finds the strongest moments with the Claude API, and renders captioned clips.",
    kind: "Collaboration",
    role: "Collaborator: testing and improving",
    categories: ["AI"],
    status: "In progress",
    stack: ["Python", "FastAPI", "Claude API", "Whisper", "FFmpeg", "React"],
    live: "https://clipforgehq.vercel.app",
    ring: shots("clipforge", 3),
    ...media("clipforge"),
  },
]

/** Ring order: alternate projects so neighbouring cards differ. */
export function ringCards(): string[] {
  const queues = projects.map((p) => [...p.ring])
  const out: string[] = []
  while (queues.some((q) => q.length)) for (const q of queues) if (q.length) out.push(q.shift()!)
  return out
}

export const stats = {
  projects: projects.length,
  live: projects.filter((p) => p.live && p.kind !== "Collaboration").length,
  ai: projects.filter((p) => p.categories.includes("AI")).length,
}
