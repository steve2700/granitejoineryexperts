"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react"
import { heroItems, imgSrc, imgSrcSet } from "@/lib/portfolio"

const SLIDE_MS = 5500

// Our best photos, turning gently. Pauses on hover or focus, and has a visible pause button.
export function HeroCarousel() {
  const slides = heroItems()
  const count = slides.length
  const [index, setIndex] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const [wantsPlay, setWantsPlay] = useState(true)
  const [pointerInside, setPointerInside] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [tabHidden, setTabHidden] = useState(false)
  const [loaded, setLoaded] = useState<number[]>([0, 1])
  const touchX = useRef<number | null>(null)

  const running = wantsPlay && !pointerInside && !reduced && !tabHidden

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const apply = () => setReduced(query.matches)
    apply()
    query.addEventListener("change", apply)
    const onVisibility = () => setTabHidden(document.hidden)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      query.removeEventListener("change", apply)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  const show = (to: number) => {
    const next = (to + count) % count
    if (next !== index) setPrevious(index)
    setIndex(next)
    setLoaded((l) => Array.from(new Set([...l, next, (next + 1) % count])))
  }

  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => show(index + 1), SLIDE_MS)
    return () => clearTimeout(id)
  }, [index, running])

  const current = slides[index]

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Recent work by Granite Carpentry"
      className="relative min-h-[260px] flex-1 overflow-hidden rounded-2xl bg-slate-800 shadow-2xl sm:min-h-[340px] lg:min-h-[360px]"
      onMouseEnter={() => setPointerInside(true)}
      onMouseLeave={() => setPointerInside(false)}
      onFocus={() => setPointerInside(true)}
      onBlur={() => setPointerInside(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        touchX.current = null
        if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1))
      }}
    >
      <style>{`@keyframes heroFill{from{width:0}to{width:100%}}`}</style>

      {/* Photos live in their own layer so the buttons always stay on top */}
      <div className="absolute inset-0 z-0">
      {slides.map((item, i) => {
        const active = i === index
        const leaving = i === previous && !active
        return (
          <div
            key={item.slug}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${active ? "z-20 opacity-100" : leaving ? "z-10 opacity-100" : "z-0 opacity-0"}`}
          >
            {loaded.includes(i) && (
              <img
                src={imgSrc(item, 800)}
                srcSet={imgSrcSet(item)}
                sizes="(min-width: 1024px) 50vw, 100vw"
                width={item.width}
                height={item.height}
                alt={active ? item.alt : ""}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                decoding="async"
                style={{ transition: "transform 7000ms linear" }}
                className={`absolute inset-0 h-full w-full object-cover object-bottom motion-reduce:!transform-none ${(active || leaving) && !reduced ? "scale-[1.07]" : "scale-100"}`}
              />
            )}
          </div>
        )
      })}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />

      {/* Progress bars, like a story. Tap one to jump to that photo. */}
      <div className="absolute inset-x-3 top-3 flex gap-1.5">
        {slides.map((item, i) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => show(i)}
            aria-label={`Show photo ${i + 1} of ${count}`}
            aria-current={i === index}
            className="group flex h-6 flex-1 items-center"
          >
            <span className="relative block h-1 w-full overflow-hidden rounded-full bg-white/35">
              <span
                key={i === index ? `on-${index}` : `off-${i}`}
                className="absolute inset-y-0 left-0 block rounded-full bg-white"
                style={
                  i < index || (i === index && !running && !wantsPlay)
                    ? { width: "100%" }
                    : i === index
                      ? { animation: `heroFill ${SLIDE_MS}ms linear forwards`, animationPlayState: running ? "running" : "paused" }
                      : { width: 0 }
                }
              />
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setWantsPlay((p) => !p)}
        aria-label={wantsPlay ? "Pause the photos" : "Play the photos"}
        className="absolute right-3 top-9 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
      >
        {wantsPlay && !reduced ? <Pause className="h-5 w-5" aria-hidden="true" /> : <Play className="h-5 w-5" aria-hidden="true" />}
      </button>

      <button type="button" onClick={() => show(index - 1)} aria-label="Previous photo"
        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/70">
        <ArrowLeft className="h-6 w-6" aria-hidden="true" />
      </button>
      <button type="button" onClick={() => show(index + 1)} aria-label="Next photo"
        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/70">
        <ArrowRight className="h-6 w-6" aria-hidden="true" />
      </button>

      <div className="absolute bottom-4 left-4 max-w-[68%] sm:bottom-6 sm:left-6">
        <Link href="/portfolio" className="inline-flex flex-col rounded-2xl bg-white/92 px-4 py-2 text-slate-900 shadow-lg backdrop-blur hover:bg-white">
          <span className="text-xs font-semibold text-slate-600" aria-live={running ? "off" : "polite"}>{current.title}</span>
          <span className="inline-flex items-center gap-2 text-sm font-bold">
            See more of our work <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </div>
  )
}
