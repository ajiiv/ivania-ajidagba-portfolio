// Single source of truth for every project shown on the portfolio.
// Facts here are confirmed by Ivania or verified in the project's repo.
// Do not add claims (clients, numbers, outcomes) that are not confirmed.

export type ProjectKind = "Client work" | "Concept project" | "Personal project" | "Collaboration"
export type ProjectCategory = "Web" | "AI" | "DevOps"
export type ProjectStatus = "Live" | "Live (demo mode)" | "In progress"

export type Project = {
  slug: string
  name: string
  /** One plain sentence: what it is and what it does. */
  oneLiner: string
  /** Who the project is for. */
  audience: string
  /** What it does: three or four plain points. */
  features: string[]
  /** Optional context line (e.g. what a demo is connected to). */
  note?: string
  kind: ProjectKind
  role: string
  categories: ProjectCategory[]
  status: ProjectStatus
  stack: string[]
  live?: string
  repo?: string
  /** Headline on the work carousel; a newline starts a second line. */
  poster: string
  /** Backdrop colour while this project is in focus. */
  accent: string
  /** 3:2 screens for the hero ribbon (scripts/make-hero-assets.mjs). */
  ribbon: string[]
  /** Portrait phone screens: the carousel cards. */
  ring: string[]
  desktop: string
  desktopFull: string
  mobileFull: string
}

const shots = (slug: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/work/${slug}/ring-${String(i + 1).padStart(2, "0")}.webp`)

const ribbon = (slug: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/work/${slug}/ribbon-${String(i + 1).padStart(2, "0")}.webp`)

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
    audience: "Rita's clients, who book from their phones, and Rita, who manages every booking.",
    features: [
      "Clients choose a set, a location (Bingham or Kaduna), a day and a time on a live schedule calendar.",
      "A booking is saved on the server before the confirmation and its reference appear, with a one-tap WhatsApp message to Rita.",
      "Prices, a contact form and a photo portfolio with a swipeable lightbox.",
      "A password-protected admin page shows bookings on a calendar, plus every message."
    ],
    categories: ["Web", "DevOps"],
    status: "Live",
    stack: ["Python", "FastAPI", "PostgreSQL", "Supabase", "Vercel", "pytest"],
    live: "https://lash-by-rita.vercel.app",
    repo: "https://github.com/ajiiv/lash-by-rita",
    poster: "Lash\nby Rita",
    accent: "#c2517a",
    ribbon: ribbon("lash-by-rita", 3),
    ring: shots("lash-by-rita", 6),
    ...media("lash-by-rita"),
  },
  {
    slug: "kcal",
    name: "Kaduna Climate Action Lab",
    oneLiner:
      "The website for a youth-led climate initiative of the Global Shapers Community Kaduna Hub. Visitors explore its programmes and a 3D map of Kaduna State, then sign up to volunteer, partner or give support.",
    kind: "Client work",
    role: "Designed, built and deployed",
    audience: "Young people, communities, partners and supporters who want to take part in climate action across Kaduna State.",
    features: [
      "A 3D map of Kaduna State's 23 local government areas, marking the seven in KCAL's Phase One plan.",
      "Pages for programmes, the climate fellowship, focus areas, impact targets, the team and partners.",
      "Volunteer, partner and support forms that save to a Supabase database, with row-level security and spam protection.",
      "Light and dark themes, and layouts that work on phones."
    ],
    categories: ["Web", "DevOps"],
    status: "Live",
    stack: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Three.js", "Supabase", "Vercel"],
    live: "https://www.kcalproject.site",
    poster: "Kaduna Climate\nAction Lab",
    accent: "#1f6fd1",
    ribbon: ribbon("kcal", 3),
    ring: shots("kcal", 6),
    ...media("kcal"),
  },
  {
    slug: "nova-space-interiors",
    name: "Nova Space Interiors",
    oneLiner:
      "A proposed website for a furniture and interiors showroom in Jabi, Abuja. Visitors browse seven collections, look at pieces up close, and send an enquiry straight to WhatsApp.",
    kind: "Concept project",
    role: "Designed, built and deployed",
    audience: "People furnishing a home in Abuja who want to see a showroom's range before they visit.",
    features: [
      "A moving hero of illustrated furniture that pauses on hover and stays still for visitors who prefer less motion.",
      "Seven collections with their own pages, plus featured pieces, materials and showroom sections.",
      "An enquiry form that checks the details, then opens the finished message in WhatsApp.",
      "Light and dark themes, with accessibility, keyboard and mobile checks run as scripts."
    ],
    note: "An unsolicited concept, not commissioned by the business. The furniture is illustrated.",
    categories: ["Web"],
    status: "Live",
    stack: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Motion", "Vercel"],
    live: "https://nova-space-interiors.vercel.app",
    poster: "Nova Space\nInteriors",
    accent: "#a9713f",
    ribbon: ribbon("nova-space-interiors", 3),
    ring: shots("nova-space-interiors", 4),
    ...media("nova-space-interiors"),
  },
  {
    slug: "chatbuddy",
    name: "ChatBuddy",
    oneLiner:
      "An AI assistant that connects to a real website, reads its pages and products, and answers visitors' questions with links back to the right page.",
    kind: "Personal project",
    role: "Designed and built",
    audience: "Online shops and organisations that want their website to answer visitors' questions at any hour.",
    features: [
      "Crawls a website (up to 3,000 pages), including product names, prices and stock.",
      "Built-in search picks the best passages for each question, so an answer costs about the same however big the site is.",
      "Answers through the Claude API with a link back to the page it came from. A free demo mode answers straight from the saved site.",
      "An animated robot mascot, and one line of code adds the chat to any website."
    ],
    note: "Shown here connected to a real online shop's public website, in demo mode.",
    categories: ["AI", "Web"],
    status: "Live (demo mode)",
    stack: ["JavaScript", "Node.js", "Express", "Claude API", "Web crawler", "Search (BM25)"],
    repo: "https://github.com/ajiiv/Chat-buddy-",
    poster: "Chat\nBuddy",
    accent: "#e0141d",
    ribbon: ribbon("chatbuddy", 1),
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
    audience: "Clippers, creators and brands who turn long recordings into short videos for social media.",
    features: [
      "Transcribes recordings word by word and detects shot changes.",
      "Uses the Claude API to pick the strongest standalone moments.",
      "Renders vertical, square or wide clips with captions, face-following framing and even loudness.",
      "Workspaces and a review studio where people approve each clip before it is exported."
    ],
    note: "A collaboration: I test ClipForge and help improve it.",
    categories: ["AI"],
    status: "In progress",
    stack: ["Python", "FastAPI", "Claude API", "Whisper", "FFmpeg", "React"],
    live: "https://clipforgehq.vercel.app",
    poster: "Clip\nForge",
    accent: "#c98a1b",
    ribbon: ribbon("clipforge", 2),
    ring: shots("clipforge", 3),
    ...media("clipforge"),
  },
]

type Shot = { src: string; title: string }

/** Alternate projects so neighbouring cards differ. */
function interleave(key: "ring" | "ribbon"): Shot[] {
  const queues = projects.map((p) => p[key].map((src) => ({ src, title: p.name })))
  const out: Shot[] = []
  while (queues.some((q) => q.length)) for (const q of queues) if (q.length) out.push(q.shift()!)
  return out
}

export const ringCards = () => interleave("ring").map((s) => s.src)
export const ribbonCards = () => interleave("ribbon")

export const stats = {
  projects: projects.length,
  live: projects.filter((p) => p.live && p.kind !== "Collaboration").length,
  ai: projects.filter((p) => p.categories.includes("AI")).length,
}
