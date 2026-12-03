// Skills, experience and process. Every item is backed by a project repo,
// the original CV, or Ivania's confirmed answers. No percentage ratings.

export type SkillGroup = { title: string; skills: string[]; evidence: string }

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "HTML", "CSS", "SQL"],
    evidence: "Used across Lash by Rita, Nestwell Realty, ChatBuddy and this site.",
  },
  {
    title: "Frontend",
    skills: ["Responsive, mobile-first layouts", "Accessibility", "Reduced-motion support", "Interactive UI (calendars, galleries, filters)", "Next.js", "React", "Tailwind CSS"],
    evidence: "Lash by Rita's booking calendar, Nestwell's search and galleries, this portfolio.",
  },
  {
    title: "Backend & data",
    skills: ["FastAPI", "Node.js", "Express", "REST APIs", "Form validation", "Admin authentication", "PostgreSQL", "Supabase", "Neon"],
    evidence: "Lash by Rita (FastAPI + Postgres), Nestwell (Express + Supabase), ChatBuddy (Express).",
  },
  {
    title: "DevOps",
    skills: ["Git", "GitHub", "Vercel deployments from Git", "Preview and production environments", "Environment variables and secrets", "Secret scanning before publishing"],
    evidence: "Every project here is deployed or versioned by me; repos were history-scanned before going public.",
  },
  {
    title: "Testing & security",
    skills: ["pytest (API, security, browser tests)", "Playwright", "Rate limiting", "Input validation", "Security reviews"],
    evidence: "Lash by Rita's test suite and security report.",
  },
  {
    title: "AI development",
    skills: ["Claude API", "AI-assisted development with Claude Code","Site search for AI answers (BM25)"],
    evidence: "ChatBuddy, and testing ClipForge.",
  },
  {
    title: "Creative",
    skills: ["Graphic design (Photoshop, Illustrator, Canva)", "Video editing (Premiere Pro, CapCut)", "Social media strategy", "Digital storytelling"],
    evidence: "Duniate Culture and Indigo Jerseys.",
  },
]

export type Step = { title: string; text: string }

export const shipSteps: Step[] = [
  { title: "Design", text: "Mobile-first layouts built on a small design system of colours, type and motion, like the one behind this site." },
  { title: "Build", text: "A real backend from day one: FastAPI or Express, with Postgres on Supabase or Neon." },
  { title: "Test", text: "Automated API, security and browser tests. Lash by Rita runs a pytest suite before every release." },
  { title: "Secure", text: "Validated inputs, rate limits, secrets kept in environment variables, and git history scanned before a repo goes public." },
  { title: "Deploy", text: "Push to GitHub, Vercel builds and deploys. Changes are checked on a preview before they reach production." },
]

export type Role = { title: string; org: string; when: string; points: string[] }

export const experience: Role[] = [
  {
    title: "Freelance Web Developer & DevOps Practitioner",
    org: "Self-employed",
    when: "2025 – present",
    points: [
      "Designed, built and deployed Lash by Rita, a booking website for a paying client, with a FastAPI backend, Postgres and an admin page.",
      "Built Nestwell Realty and ChatBuddy as personal projects: a full real estate site and an AI assistant for websites.",
      "Test and help improve ClipForge, an AI video clipping tool, as a collaborator.",
      "Handle my own deployments, environment configuration and security checks on Vercel and GitHub.",
    ],
  },
  {
    title: "Social Media Manager & Content Creator",
    org: "Duniate Culture, Nigeria",
    when: "Earlier",
    points: [
      "Ran social media campaigns promoting African arts and culture.",
      "Created graphics, videos and articles that told the organisation's story.",
    ],
  },
  {
    title: "Social Media & Digital Content Specialist",
    org: "Indigo Jerseys, USA (remote)",
    when: "Earlier",
    points: ["Designed promotional graphics, edited videos and managed brand pages for a sportswear brand."],
  },
]

export const education = { degree: "BSc Chemistry", school: "Kaduna State University", when: "2019 – 2024" }

// Lines on the Assistant Wall. Facts from the ChatBuddy and ClipForge READMEs.
// The first third cycles through the centre column.
export const aiMessages: string[] = [
  "I read a whole website,\nup to 3,000 pages,\nso I can answer for it.",
  "Drop in a long video.\nClaude finds the moments\nworth sharing.",
  "Asked about delivery?\nI answer from the shop's\nown shipping page.",
  "I know the products,\ntheir prices and stock,\nstraight from the site.",
  "Every word transcribed\nwith exact timings.",
  "Vertical, square or wide,\nwith captions burned in.",
  "No API credits yet?\nDemo mode answers from\nthe saved site for free.",
  "Every clip waits for\na person to approve it.",
  "One line of code\nadds me to any website.",
]
