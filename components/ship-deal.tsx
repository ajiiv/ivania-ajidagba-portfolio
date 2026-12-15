"use client"

import { CardDeal, type DealCard } from "@/components/ui/card-deal"
import type { Step } from "@/content/profile"

/**
 * "How I ship" as a dealt grid: one card per step rises from the lower corner, curls in flight,
 * fills with iris light and flattens into its cell. The iris bloom behind the grid grows as the
 * cards land and then follows the pointer through the gaps.
 *
 * Copy comes from content/profile.ts — this component only decides how a step looks on a card.
 */
export function ShipDeal({ steps }: { steps: Step[] }) {
  const cards: DealCard[] = steps.map((step, i) => ({
    label: `Step ${i + 1}, ${step.title}: ${step.text}`,
    content: (
      // The card is the container, so cqw measures the whole card and the type scales with it.
      // Colours come through --deal-* so the copy filled with the light flips to white on iris.
      <div className="h-full w-full bg-[var(--deal-bg,var(--paper))] text-[var(--deal-ink,var(--ink))] [container-type:size]">
        <div className="flex h-full flex-col justify-between p-[6cqw]">
          <span className="font-mono text-[3.2cqw] tracking-[0.08em] uppercase opacity-70">
            Step {i + 1}
          </span>
          <div>
            <span className="block text-[8cqw] leading-none font-bold tracking-[-0.03em]">
              {step.title}
            </span>
            <span className="mt-[2.4cqw] block max-w-[72%] text-[3.4cqw] leading-[1.35] text-[var(--deal-mute,color-mix(in_srgb,var(--ink)_65%,transparent))]">
              {step.text}
            </span>
          </div>
        </div>
      </div>
    ),
  }))

  return (
    <CardDeal
      cards={cards}
      columns={2}
      aspect={0.58}
      radius={18}
      length={3.6}
      tint="var(--iris)"
      tintInk="#ffffff"
      curl={100}
    >
      {/* A night band under the cards: an iris bloom rises from below as they land. */}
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
      {/* The foot fades to paper, so the dark band meets the skills band below without a hard edge. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(180deg,transparent_0%,color-mix(in_srgb,var(--paper)_10%,transparent)_25%,color-mix(in_srgb,var(--paper)_40%,transparent)_55%,color-mix(in_srgb,var(--paper)_85%,transparent)_82%,var(--paper)_100%)]"
        style={{ opacity: "clamp(0, (var(--form) - 0.6) * 2.5, 1)" }}
      />
      {/* The section heading: in on load, then lifts and blurs away as the first card comes up. */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-[var(--gutter)] pb-[6svh] text-center">
        <div
          style={{
            opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
            translate: "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)",
            filter: "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))",
          }}
        >
          <h2 className="text-[clamp(32px,6vw,68px)] leading-[1.02] font-bold tracking-[-0.035em] text-balance">
            <span className="block">How I ship</span>
            <span className="block text-mist">Five steps, every project.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-[17px] text-mist">
            Scroll to deal them.
          </p>
        </div>
      </div>
    </CardDeal>
  )
}
