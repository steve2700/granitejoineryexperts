"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { Modal } from "@/components/modal"
import { QuoteFlow, type QuoteProject } from "@/components/quote-flow"
import { CONTACT } from "@/lib/contact"
import { PORTFOLIO_FILTERS, imgSrc, imgSrcSet, largestSrc, portfolio, type PortfolioItem } from "@/lib/portfolio"

// Photos fade in gently as you scroll to them. Photos already on screen stay still, so nothing flickers.
function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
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
      className={`${className} ${state === "waiting" ? "opacity-0" : ""} ${
        state === "in" ? "duration-700 animate-in fade-in slide-in-from-bottom-4 fill-mode-both" : ""
      }`}
    >
      {children}
    </div>
  )
}

export function PortfolioGallery() {
  const [filter, setFilter] = useState<(typeof PORTFOLIO_FILTERS)[number]>("All")
  const [active, setActive] = useState<number | null>(null)
  const [flow, setFlow] = useState<QuoteProject | null>(null)

  const shown = filter === "All" ? portfolio : portfolio.filter((p) => p.category === filter)
  const current: PortfolioItem | null = active !== null ? shown[active] ?? null : null
  const move = (step: number) => setActive((i) => (i === null ? i : (i + step + shown.length) % shown.length))

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") move(1)
      if (e.key === "ArrowLeft") move(-1)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [active, shown.length])

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter photos">
        {PORTFOLIO_FILTERS.map((f) => {
          const count = f === "All" ? portfolio.length : portfolio.filter((p) => p.category === f).length
          return (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f)
                setActive(null)
              }}
              className={`min-h-11 rounded-full border-2 px-5 text-sm font-bold transition-colors ${
                filter === f
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-300 bg-white text-slate-800 hover:border-amber-500"
              }`}
            >
              {f} <span className="opacity-70">({count})</span>
            </button>
          )
        })}
      </div>

      <div key={filter} className="columns-1 gap-4 duration-300 animate-in fade-in sm:columns-2 lg:columns-3 motion-reduce:animate-none">
        {shown.map((item, i) => (
          <Reveal key={item.slug} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => setActive(i)}
              className="group relative block w-full overflow-hidden rounded-2xl bg-slate-200 text-left shadow-sm ring-1 ring-slate-900/5 transition-shadow hover:shadow-xl focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              <img
                src={imgSrc(item, 800)}
                srcSet={imgSrcSet(item)}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                width={item.width}
                height={item.height}
                alt={item.alt}
                loading={i < 3 ? "eager" : "lazy"}
                decoding="async"
                style={{ backgroundColor: item.color }}
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-900">
                {item.category}
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pb-4 pr-[26%] pt-14 text-white">
                <span className="block text-sm font-bold leading-snug">{item.title}</span>
                <span className="mt-1 block text-xs opacity-90">Tap to see it larger</span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <Modal
        open={current !== null}
        onClose={() => setActive(null)}
        label={current?.title ?? "Photo"}
        className="flex max-h-[94dvh] max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:rounded-3xl"
      >
        {current && (
          <>
            <div className="relative flex shrink-0 justify-center bg-slate-950">
              <img
                key={current.slug}
                src={imgSrc(current, 1200)}
                srcSet={imgSrcSet(current)}
                sizes="(min-width: 768px) 768px, 100vw"
                width={current.width}
                height={current.height}
                alt={current.alt}
                decoding="async"
                className="max-h-[56dvh] w-auto max-w-full object-contain duration-300 animate-in fade-in motion-reduce:animate-none"
              />
              <button type="button" onClick={() => setActive(null)} aria-label="Close this photo"
                className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80">
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
              {shown.length > 1 && (
                <>
                  <button type="button" onClick={() => move(-1)} aria-label="Previous photo"
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80">
                    <ArrowLeft className="h-6 w-6" aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => move(1)} aria-label="Next photo"
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80">
                    <ArrowRight className="h-6 w-6" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
            <div className="space-y-3 overflow-y-auto p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-amber-700">{current.category}</p>
              <h2 className="text-xl font-black text-slate-900">{current.title}</h2>
              <p className="text-slate-700">{current.blurb}</p>
              <button
                type="button"
                onClick={() => {
                  setFlow({ title: current.title, image: largestSrc(current) })
                  setActive(null)
                }}
                className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 text-lg font-black text-slate-950 transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
              >
                Get something like this <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <p className="text-sm text-slate-600">
                Get something like this asks a few quick questions, one at a time, then sends your job card to us on WhatsApp.
                Prefer to talk? <a href={CONTACT.tel} className="font-bold underline">Call {CONTACT.phoneDisplay}</a>.
              </p>
            </div>
          </>
        )}
      </Modal>

      <QuoteFlow open={flow !== null} onClose={() => setFlow(null)} project={flow ?? undefined} />
    </div>
  )
}
