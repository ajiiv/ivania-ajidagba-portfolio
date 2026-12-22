"use client"

import { useEffect, useState } from "react"

/** True once the hero (#intro), which carries its own nav, has scrolled away. */
export function usePastHero() {
  const [past, setPast] = useState(false)
  useEffect(() => {
    const hero = document.getElementById("intro")
    if (!hero) return
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(hero)
    return () => io.disconnect()
  }, [])
  return past
}
