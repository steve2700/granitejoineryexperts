"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

// Fades content in gently as you scroll to it. Content already on screen stays still, so nothing flickers.
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<"still" | "waiting" | "in">("still")

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return
    setState("waiting")
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("in")
          seen.disconnect()
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    )
    seen.observe(el)
    return () => seen.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={state === "in" && delay ? { animationDelay: `${delay}ms` } : undefined}
      className={`${className} ${state === "waiting" ? "opacity-0" : ""} ${
        state === "in" ? "duration-700 animate-in fade-in slide-in-from-bottom-4 fill-mode-both" : ""
      }`}
    >
      {children}
    </div>
  )
}
