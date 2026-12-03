import type { Project } from "@/content/projects"

/** The plain overview of one project: what it is, who it is for, what it does. */
export function ProjectOverview({ p, headingLevel = "h3" }: { p: Project; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel
  return (
    <div>
      <p className="flex flex-wrap items-center gap-x-2 text-sm font-medium text-iris-deep">
        <span>{p.kind}</span>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1.5">
          {p.status !== "In progress" && <i className="size-1.5 rounded-full bg-coral" aria-hidden="true" />}
          {p.status}
        </span>
      </p>
      <H className="mt-1 text-[clamp(26px,2.8vw,36px)] font-bold leading-tight tracking-[-0.02em]">{p.name}</H>
      <p className="mt-3 text-[17px] leading-relaxed text-ink/85">{p.oneLiner}</p>

      <dl className="mt-5 grid gap-4 text-[15px] leading-relaxed">
        <div>
          <dt className="font-semibold">Who it&apos;s for</dt>
          <dd className="mt-0.5 text-ink/75">{p.audience}</dd>
        </div>
        <div>
          <dt className="font-semibold">What it does</dt>
          <dd className="mt-1">
            <ul className="grid gap-1.5 text-ink/75">
              {p.features.map((f) => (
                <li key={f} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-iris">
                  {f}
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt className="font-semibold">My role</dt>
          <dd className="mt-0.5 text-ink/75">
            {p.role}
            {p.note && <span className="block text-ink/60">{p.note}</span>}
          </dd>
        </div>
      </dl>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
        {p.stack.map((s) => (
          <li key={s} className="rounded-full border border-ink/15 px-3 py-1 font-mono text-xs text-ink/70">
            {s}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold">
        {p.live && (
          <a className="underline decoration-iris underline-offset-4 transition-colors hover:text-iris-deep" href={p.live} target="_blank" rel="noreferrer">
            Visit live site ↗
          </a>
        )}
        {p.repo && (
          <a className="underline decoration-ink/30 underline-offset-4 transition-colors hover:text-iris-deep" href={p.repo} target="_blank" rel="noreferrer">
            Code on GitHub ↗
          </a>
        )}
      </div>
    </div>
  )
}
