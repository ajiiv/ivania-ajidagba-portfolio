"use client"

import { useEffect, useRef } from "react"

/** A ragged edge, repeatable on server and client: fixed sines rather than Math.random. */
const edge = (seed: number, base: number, amp: number) =>
  Array.from({ length: 81 }, (_, i) => {
    const x = (i / 80) * 100
    const n = Math.sin(i * 0.23 + seed) * 0.55 + Math.sin(i * 1.7 + seed * 3) * 0.25 + Math.sin(i * 4.1 + seed * 7) * 0.2
    return [x, base + n * amp] as const
  })
const poly = (top: readonly (readonly [number, number])[], bottom: readonly (readonly [number, number])[]) =>
  `polygon(${[...top, ...[...bottom].reverse()].map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",")})`

const FRINGE = poly(edge(1.2, 7, 6), edge(4.4, 93, 6))
const SHEET = poly(edge(1.25, 9.5, 6), edge(4.35, 90.5, 6))

/** A strip of black paper torn across the page, with the words riding a wave along it. */
export function TornMarquee({ words }: { words: string[] }) {
  const root = useRef<HTMLDivElement>(null)
  const path = useRef<SVGTextPathElement>(null)
  const unit = useRef<SVGTSpanElement>(null)
  const run = words.map((w) => `${w} \u2738\u00a0\u2726\u00a0\u2724 `).join("")

  useEffect(() => {
    const el = root.current
    const tp = path.current
    if (!el || !tp || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf = 0
    let last = 0
    let x = 0
    let w = 0
    const measure = () => (w = unit.current?.getComputedTextLength() ?? 0)
    const tick = (now: number) => {
      x += Math.min(64, now - last) * 0.09
      last = now
      if (w) tp.setAttribute("startOffset", String(-(x % w)))
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (!e.isIntersecting) return
      measure()
      last = performance.now()
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    document.fonts?.ready.then(measure)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    // Pulled up by its own height, so it slides over the foot of the hero while the ribbon is still
    // leaving. With reduced motion the hero is one still screen, so it follows on normally.
    <div
      ref={root}
      className="relative z-10 mt-[calc(-1*(clamp(190px,26vw,400px)+clamp(24px,5vw,72px)))] overflow-hidden pb-[clamp(24px,5vw,72px)] motion-reduce:mt-0 motion-reduce:texture-paper"
    >
      <p className="sr-only">{words.join(", ")}</p>
      <div aria-hidden="true" className="relative h-[clamp(190px,26vw,400px)]">
        <div className="absolute inset-0 bg-white" style={{ clipPath: FRINGE }} />
        <div className="texture-dark absolute inset-0" style={{ clipPath: SHEET }}>
          {/* Fixed-height units, so phones crop the wave's ends rather than shrinking the type. */}
          <svg viewBox="0 0 1600 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
            <path id="torn-wave" d="M-200 250 C 200 130, 500 130, 800 230 S 1400 330, 1800 170" fill="none" />
            <text className="font-wide" fontSize="128" fill="var(--paper)">
              <textPath ref={path} href="#torn-wave" startOffset="0">
                <tspan ref={unit}>{run}</tspan>
                {run}
                {run}
              </textPath>
            </text>
          </svg>
        </div>
      </div>
    </div>
  )
}
