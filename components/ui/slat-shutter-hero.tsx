"use client"

import * as React from "react"
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
  cubicBezier,
  AnimatePresence,
  type MotionValue,
} from "motion/react"
import { cn } from "@/lib/utils"

const ease = cubicBezier(0.42, 0, 0, 1)

export interface SlatShutterHeroProps {
  /** Section id, for in-page links */
  id?: string
  /** Image shown first, cut into vertical slats */
  coverSrc: string
  /** Image revealed behind the slats */
  revealSrc: string
  /** Two-line headline shown over the cover image */
  coverTitle: [string, string]
  /** Two-line headline shown once the slats have opened */
  revealTitle: [string, string]
  /** Small line above the headline (cover state) */
  kicker?: string
  /** Small line above the headline once revealed (falls back to kicker) */
  revealKicker?: string
  /** Caption shown bottom right once revealed */
  caption?: string
  /** Number of slats (4 to 12 works best) */
  slats?: number
  /** Scroll length of the section, in viewport heights */
  length?: number
  className?: string
}

function Slat({
  index,
  count,
  progress,
  src,
}: {
  index: number
  count: number
  progress: MotionValue<number>
  src: string
}) {
  // open from the centre outwards
  const mid = (count - 1) / 2
  const order = Math.abs(index - mid) / Math.max(mid, 1)
  const start = 0.12 + order * 0.16
  const end = start + 0.42
  const dir = index % 2 === 0 ? -1 : 1
  const y = useTransform(progress, [start, end], ["0%", `${dir * 104}%`], { ease })
  const scaleX = useTransform(progress, [start, end], [1, 0.82], { ease })

  return (
    <motion.div
      aria-hidden
      className="relative h-full overflow-hidden will-change-transform"
      style={{ y, scaleX, width: `${100 / count}%` }}
    >
      <div
        className="absolute inset-y-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${src})`,
          width: `${count * 100}%`,
          left: `${-index * 100}%`,
        }}
      />
    </motion.div>
  )
}

const titleClass = "text-[clamp(40px,5.6vw,84px)] font-normal leading-[1.02] tracking-[-0.035em] text-white"

function Headline({ lines, kicker }: { lines: [string, string]; kicker?: string }) {
  return (
    <motion.div initial="hidden" animate="show" exit="exit">
      {kicker && (
        <span className="mb-4 block overflow-hidden">
          <motion.p
            className="font-mono text-[14px] text-white/80"
            variants={{
              hidden: { y: "110%" },
              show: { y: "0%", transition: { duration: 0.7, ease: [0.42, 0, 0, 1] } },
              exit: { y: "-110%", transition: { duration: 0.35, ease: [0.42, 0, 1, 1] } },
            }}
          >
            {kicker}
          </motion.p>
        </span>
      )}
      <h3 className={titleClass}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em] md:whitespace-nowrap">
            <motion.span
              className="block"
              variants={{
                hidden: { y: "110%" },
                show: { y: "0%", transition: { duration: 0.9, ease: [0.42, 0, 0, 1], delay: 0.08 * i } },
                exit: { y: "-110%", transition: { duration: 0.45, ease: [0.42, 0, 1, 1], delay: 0.05 * i } },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h3>
    </motion.div>
  )
}

export function SlatShutterHero({
  id,
  coverSrc,
  revealSrc,
  coverTitle,
  revealTitle,
  kicker,
  revealKicker,
  caption,
  slats = 8,
  length = 3,
  className,
}: SlatShutterHeroProps): React.JSX.Element {
  const ref = React.useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })
  const [revealed, setRevealed] = React.useState(false)

  useMotionValueEvent(scrollYProgress, "change", (v) => setRevealed(v > 0.42))

  const revealScale = useTransform(progress, [0.1, 0.85], [1.18, 1], { ease })
  const shade = useTransform(progress, [0, 0.5], [0.45, 0.2])
  const capOpacity = useTransform(progress, [0.7, 0.85], [0, 1])

  if (reduce) {
    return (
      <section id={id} className={cn("relative h-svh w-full overflow-hidden bg-black", className)}>
        <img src={revealSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-x-0 bottom-0 grid gap-10 p-6 md:p-12 lg:pl-[108px]">
          <div>
            {kicker && <p className="mb-4 font-mono text-[14px] text-white/80">{kicker}</p>}
            <h3 className={titleClass}>
              {coverTitle[0]}
              <br />
              {coverTitle[1]}
            </h3>
          </div>
          <div>
            {(revealKicker ?? kicker) && <p className="mb-4 font-mono text-[14px] text-white/80">{revealKicker ?? kicker}</p>}
            <h3 className={titleClass}>
              {revealTitle[0]}
              <br />
              {revealTitle[1]}
            </h3>
            {caption && <p className="mt-6 text-[15px] text-white/85">{caption}</p>}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id={id}
      ref={ref}
      className={cn("relative w-full bg-black", className)}
      style={{ height: `${length * 100}svh` }}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* revealed image */}
        <motion.img
          src={revealSrc}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-top"
          style={{ scale: revealScale }}
        />

        {/* slats */}
        <div className="absolute inset-0 flex">
          {Array.from({ length: slats }).map((_, i) => (
            <Slat key={i} index={i} count={slats} progress={progress} src={coverSrc} />
          ))}
        </div>

        <motion.div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: shade }} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

        {/* copy */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-8 p-6 md:px-12 md:pb-12 lg:pl-[108px]">
          <div className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              {revealed ? (
                <Headline key="r" lines={revealTitle} kicker={revealKicker ?? kicker} />
              ) : (
                <Headline key="c" lines={coverTitle} kicker={kicker} />
              )}
            </AnimatePresence>
          </div>
          {caption && (
            <motion.p
              className="hidden max-w-[28ch] text-right text-[15px] leading-snug text-white/85 md:block"
              style={{ opacity: capOpacity }}
            >
              {caption}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  )
}

export default SlatShutterHero
