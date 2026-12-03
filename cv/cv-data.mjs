// Single source for the CV. `node cv/build-cv.mjs` writes the .md, .docx and .pdf.
// Every line is backed by Ivania's original CV, her confirmed answers, or her repos.
// See docs/CV_CHANGELOG.md for what changed from the original and why.

export const cv = {
  name: "Ivania Ajidagba",
  title: "Web Developer & DevOps Practitioner",
  contact: [
    "Kaduna, Nigeria",
    "+234 70 4753 5198 (WhatsApp)",
    "ajidagabivan@gmail.com",
    "github.com/ajiiv",
    "ivania-ajidagba.vercel.app",
  ],
  summary:
    "Web developer and DevOps practitioner who builds full-stack websites and AI tools, then tests, secures and deploys them. I work in Python (FastAPI) and JavaScript (Node.js, Next.js) with PostgreSQL on Supabase and Neon, and ship through GitHub and Vercel. My background in social media and video for culture and fashion brands shapes how I design and write for real users.",
  skills: [
    ["Languages", "Python, JavaScript, TypeScript, HTML, CSS, SQL"],
    ["Frontend", "Responsive mobile-first layouts, accessibility, Next.js, React, Tailwind CSS"],
    ["Backend & data", "FastAPI, Node.js, Express, REST APIs, form validation, admin authentication, PostgreSQL, Supabase, Neon"],
    ["DevOps", "Git, GitHub, Vercel deployments from Git, preview and production environments, environment variables and secrets, secret scanning"],
    ["Testing & security", "pytest (API, security and browser tests), Playwright, rate limiting, input validation, security reviews"],
    ["AI development", "Claude API, AI-assisted development with Claude Code, BM25 site search for AI answers"],
    ["Creative", "Photoshop, Illustrator, Canva, Premiere Pro, CapCut, social media strategy, digital storytelling"],
  ],
  experience: [
    {
      title: "Freelance Web Developer & DevOps Practitioner",
      org: "Self-employed, Kaduna",
      when: "2025 – Present",
      points: [
        "Lash by Rita (paying client): designed, built and deployed a booking website with a FastAPI backend, PostgreSQL on Supabase and a password-protected admin page. Clients book a set, location, day and time on a live schedule calendar.",
        "Wrote pytest API, security and browser tests for Lash by Rita; added rate limiting and input validation; kept secrets in Vercel environment variables and checked changes on a preview before production.",
        "Nestwell Realty (personal project): real estate website with Express and Supabase, with search and filters, property galleries and maps, enquiry forms saved to the database and an admin view. Deploys automatically from GitHub to Vercel.",
        "ChatBuddy (personal project): AI customer-care assistant that crawls a website (up to 3,000 pages), ranks passages with BM25 search and answers through the Claude API with links to the source page. Embeds on any site with one line of code.",
        "ClipForge (collaboration): test and help improve an AI video clipping tool that uses the Claude API, Whisper transcription and FFmpeg rendering.",
        "Built my portfolio with Next.js and TypeScript and a Python (FastAPI) contact API on Vercel.",
      ],
    },
    {
      title: "Social Media Manager & Content Creator",
      org: "Duniate Culture, Nigeria",
      when: "",
      points: [
        "Developed and managed social media campaigns promoting African arts and culture.",
        "Created graphics, videos and articles, and grew engagement through content planning and community interaction.",
        "Supported digital storytelling around the organisation's mission and initiatives.",
      ],
    },
    {
      title: "Social Media & Digital Content Specialist",
      org: "Indigo Jerseys, USA (Remote)",
      when: "",
      points: [
        "Designed promotional graphics and edited videos for brand marketing.",
        "Managed social media pages with consistent brand messaging and collaborated on creative campaigns.",
      ],
    },
  ],
  projects: [
    ["Lash by Rita", "lash-by-rita.vercel.app · github.com/ajiiv/lash-by-rita"],
    ["Nestwell Realty", "nestwell-realty.vercel.app · github.com/ajiiv/nestwell-realty"],
    ["ChatBuddy", "github.com/ajiiv/Chat-buddy-"],
  ],
  education: [["BSc Chemistry", "Kaduna State University", "2019 – 2024"]],
  footer: "Available for freelance, contract or full-time work.",
}
