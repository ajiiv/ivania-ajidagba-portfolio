"use client"

import { PrismHero } from "@/components/ui/prism-hero"
import { site } from "@/content/site"
import { stats } from "@/content/projects"

/**
 * The hero: a faceted crystal that refracts the headline rendered behind it, inside the 3D scene.
 *
 * Two things this wrapper exists to handle:
 *
 * 1. Accessibility. PrismHero draws the headline to a canvas texture inside the R3F scene and
 *    renders no heading element, so on its own the page would have no <h1> for screen readers or
 *    search engines. The visually-hidden heading below is the real one.
 * 2. Colour. background, tint and accent are passed to THREE.Color, which cannot parse a CSS
 *    custom property — so these are the literal values of --night, --foreground and --iris rather
 *    than var() references. Keep them in step with app/globals.css by hand.
 */
const NIGHT = "#130F18" // --night
const INK_ON_NIGHT = "#F3EFF7" // --foreground
const IRIS = "#8B6CFF" // --iris

const DESCRIPTION =
  "I build websites for real businesses and AI assistants that know them, then test, secure and deploy them myself."

export function PrismHeroSection() {
  return (
    <div className="relative">
      {/* The page's real heading. PrismHero's own headline is a texture inside the canvas. */}
      <h1 className="sr-only">
        {site.name} — {site.title}. {DESCRIPTION}
      </h1>

      <PrismHero
        eyebrow={site.title}
        headline={site.name}
        description={DESCRIPTION}
        meta={[
          `${stats.projects} Projects`,
          `${stats.live} Live sites`,
          `${stats.ai} AI projects`,
        ]}
        background={NIGHT}
        foreground={INK_ON_NIGHT}
        accent={IRIS}
        tint="#ffffff"
        dispersion={0.42}
        displayFont="var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif"
        topInset
        action={
          <a
            href="#work"
            className="rounded-full bg-iris px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            See the work
          </a>
        }
        secondaryAction={
          <a
            href="#contact"
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-mist ring-1 ring-white/15 transition-colors hover:text-white"
          >
            Get in touch
          </a>
        }
      />
    </div>
  )
}
