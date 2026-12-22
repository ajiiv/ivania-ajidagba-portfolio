"use client"

import { CardDeal, type DealCard } from "@/components/ui/card-deal"
import type { Project } from "@/content/projects"

/**
 * The hero's second beat. The Halo Ring closes on a ring of real project screens; here those
 * screens deal back out into a grid, one project per card, in the same motion language as
 * "How I ship" — rising from the lower corner, curled on the inner edge, filling with iris
 * light and draining as the next lands.
 *
 * Copy comes from content/projects.ts. This component only decides how a project looks on a card.
 */
export function WorkDeal({ projects }: { projects: Project[] }) {
  const cards: DealCard[] = projects.map((p) => ({
    label: `${p.name} — ${p.kind}, ${p.status}. ${p.oneLiner}`,
    content: (
      <div className="flex h-full w-full flex-col bg-[var(--deal-bg,var(--paper))] text-[var(--deal-ink,var(--ink))] [container-type:size]">
        {/* The real screen, filling the top of the card. CardDeal draws each face 50 times (24 strips
            x 2 copies, plus the flat face), so this is a CSS background rather than an <img>: one
            network request per project either way, but no 200 image elements and srcsets to lay out. */}
        <div
          className="m-[3cqw] mb-0 flex-1 overflow-hidden rounded-[2cqw] bg-black/5 bg-cover bg-top bg-no-repeat"
          style={{ backgroundImage: `url(${p.desktop})` }}
        />
        {/* The label strip takes the light, so the card still reads as filling and draining. */}
        <div className="flex items-end justify-between gap-[3cqw] p-[4cqw]">
          <span className="text-[6.4cqw] leading-none font-bold tracking-[-0.03em]">{p.name}</span>
          <span className="shrink-0 whitespace-nowrap text-right font-mono text-[2.6cqw] leading-[1.4] tracking-[0.04em] uppercase text-[var(--deal-mute,color-mix(in_srgb,var(--ink)_60%,transparent))]">
            {p.kind}
            <br />
            {p.status}
          </span>
        </div>
      </div>
    ),
  }))

  return (
    <CardDeal
      cards={cards}
      columns={3}
      aspect={0.72}
      radius={18}
      length={3.6}
      tint="var(--iris)"
      tintInk="#ffffff"
      curl={100}
      headroom={0.14}
      footroom={0.12}
    >
      {/* Night under the cards, with the iris bloom rising as they land — the same band as How I ship. */}
      <div className="absolute inset-0 bg-night" />
      <div
        className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
        style={{
          opacity: "calc(0.06 + var(--form) * 0.94)",
          translate: "0 calc((1 - var(--form)) * 18svh)",
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#e7e0ff_0%,#b9a4ff_16%,#8b6cff_34%,#5b3fd6_52%,#2e1f6b_74%,transparent_94%)]" />
      </div>
      {/* The foot fades to paper, so this meets the Selected work band below without a hard edge. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(180deg,transparent_0%,color-mix(in_srgb,var(--paper)_10%,transparent)_25%,color-mix(in_srgb,var(--paper)_40%,transparent)_55%,color-mix(in_srgb,var(--paper)_85%,transparent)_82%,var(--paper)_100%)]"
        style={{ opacity: "clamp(0, (var(--form) - 0.6) * 2.5, 1)" }}
      />
      {/* The hand-off line from the hero: lifts and blurs away as the first card comes up. */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-[var(--gutter)] pb-[6svh] text-center">
        <div
          style={{
            opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
            translate: "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)",
            filter: "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))",
          }}
        >
          <h2 className="text-[clamp(32px,6vw,68px)] leading-[1.02] font-bold tracking-[-0.035em] text-balance">
            <span className="block">Five projects.</span>
            <span className="block text-mist">Every one of them real.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-[17px] text-mist">Scroll to deal them.</p>
        </div>
      </div>
    </CardDeal>
  )
}
