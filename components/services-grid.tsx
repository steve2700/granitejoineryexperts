"use client"

import Link from "next/link"
import { ArrowRight, Archive, CookingPot, DoorOpen, Gem, Layers, Store, Trees, Wrench, CircleHelp, type LucideIcon } from "lucide-react"
import { QuoteFlowButton } from "@/components/quote-flow"
import { Reveal } from "@/components/reveal"
import { SITE_URL } from "@/lib/contact"
import { imgSrc, imgSrcSet, portfolio } from "@/lib/portfolio"
import { CUTOUT_PRICES, DOOR_PRICES, rand } from "@/lib/prices"

interface Service {
  service: string // the name the quote questions use
  title: string
  blurb: string
  chip: string
  href: string
  linkText: string
  icon: LucideIcon
  photo: { slug: string } | { src: string; srcSet: string; width: number; height: number; alt: string }
}

const SERVICES: Service[] = [
  {
    service: "Doors",
    title: "Doors",
    blurb: "Hang, fit or supply interior, exterior, barn, pivot, stable and security doors. Locks and handles too.",
    chip: `Standard doors: ${rand(DOOR_PRICES.interior)} interior, ${rand(DOOR_PRICES.exterior)} exterior`,
    href: "/door-installation",
    linkText: "See door services",
    icon: DoorOpen,
    photo: { slug: "black-framed-bi-fold-glass-doors-johannesburg" },
  },
  {
    service: "Kitchen",
    title: "Kitchens",
    blurb: "New kitchens, refits and repairs in shaker, modern and wood-look styles, with granite or quartz tops.",
    chip: "Kitchens from R50,000",
    href: "/kitchen-renovations",
    linkText: "See kitchen renovations",
    icon: CookingPot,
    photo: { slug: "wood-look-kitchen-timber-slat-breakfast-bar-gauteng" },
  },
  {
    service: "Built-in cupboards",
    title: "Built-in cupboards",
    blurb: "Wardrobes, walk-in closets, TV units, bookcases and dressing tables, built to fit your space.",
    chip: "Free quote",
    href: "/built-in-cupboards",
    linkText: "See built-in cupboards",
    icon: Archive,
    photo: { slug: "built-in-living-room-bookcase-shaker-doors-johannesburg" },
  },
  {
    service: "Granite & oven cutouts",
    title: "Granite & oven cutouts",
    blurb: "Granite and quartz worktops, and cutouts made bigger when your new oven or hob does not fit.",
    chip: `Oven cutouts ${rand(CUTOUT_PRICES.from)} to ${rand(CUTOUT_PRICES.to)}`,
    href: "/countertop-cutting-service-gauteng",
    linkText: "See cutout prices",
    icon: Gem,
    photo: { slug: "walnut-kitchen-gas-range-glass-display-units" },
  },
  {
    service: "Ceilings & drywall",
    title: "Ceilings & drywall",
    blurb: "New ceilings, ceiling repairs, partition walls and suspended office ceilings.",
    chip: "Free quote",
    href: "/drywall-ceilings",
    linkText: "See ceilings & drywall",
    icon: Layers,
    photo: { slug: "kitchen-ceiling-new-plasterboard-johannesburg" },
  },
  {
    service: "Plumbing",
    title: "Plumbing",
    blurb: "Leaks, geysers, blocked drains and kitchen or bathroom plumbing. Same-day service.",
    chip: "Emergency callouts",
    href: "/plumbing",
    linkText: "See plumbing",
    icon: Wrench,
    photo: {
      src: "/services/plumbing-service-800.webp",
      srcSet: "/services/plumbing-service-480.webp 480w, /services/plumbing-service-800.webp 800w",
      width: 800,
      height: 534,
      alt: "Plumber at work on a Granite Carpentry plumbing job",
    },
  },
  {
    service: "Decking & flooring",
    title: "Decking & flooring",
    blurb: "Wooden decking, laminate and vinyl flooring, fitted neatly.",
    chip: "Free quote",
    href: "/decking-flooring",
    linkText: "See decking & flooring",
    icon: Trees,
    photo: {
      src: "/services/decking-and-flooring-service-686.webp",
      srcSet: "/services/decking-and-flooring-service-480.webp 480w, /services/decking-and-flooring-service-686.webp 686w",
      width: 686,
      height: 386,
      alt: "Timber decking installed by Granite Carpentry",
    },
  },
  {
    service: "Shop or office fit-out",
    title: "Shop & office fit-outs",
    blurb: "Shops, salons and offices: custom cabinets, partitions, bulkheads and ceilings.",
    chip: "Free quote",
    href: "/portfolio",
    linkText: "See our fit-out work",
    icon: Store,
    photo: { slug: "salon-fit-out-custom-cabinets-stained-glass-johannesburg" },
  },
]

const MORE = [
  { href: "/bathroom-renovations", label: "Bathroom renovations" },
  { href: "/kitchen-cupboards", label: "Kitchen cupboards" },
  { href: "/granite-countertops", label: "Granite countertops" },
  { href: "/quartz-countertops", label: "Quartz countertops" },
  { href: "/granite-supply-and-installation", label: "Granite supply & installation" },
  { href: "/door-hanging-johannesburg", label: "Door hanging prices" },
  { href: "/barn-doors-johannesburg", label: "Barn doors" },
  { href: "/pivot-doors-johannesburg", label: "Pivot doors" },
  { href: "/security-doors-johannesburg", label: "Security doors" },
  { href: "/24-hour-emergency-carpenter-johannesburg", label: "24-hour emergency carpenter" },
  { href: "/ceiling-repairs-randburg", label: "Ceiling repairs" },
  { href: "/portfolio", label: "All our work" },
]

export function ServicesGrid() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Granite Carpentry services",
    url: `${SITE_URL}/#services`,
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, url: `${SITE_URL}${s.href}`, provider: { "@type": "LocalBusiness", name: "Granite Carpentry", url: SITE_URL }, areaServed: "Gauteng" },
    })),
  }

  return (
    <div id="services" className="scroll-mt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => {
          const item = "slug" in s.photo ? portfolio.find((p) => p.slug === (s.photo as { slug: string }).slug) : undefined
          const own = "slug" in s.photo ? undefined : (s.photo as Exclude<Service["photo"], { slug: string }>)
          const photo = item
            ? { src: imgSrc(item, 800), srcSet: imgSrcSet(item), width: item.width, height: item.height, alt: item.alt, color: item.color }
            : own
              ? { ...own, color: "#e2e8f0" }
              : null
          const Icon = s.icon
          return (
            <li key={s.service}>
              <Reveal className="h-full" delay={(i % 4) * 90}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none">
                  <div className="relative aspect-[4/3] overflow-hidden" style={{ backgroundColor: photo?.color }}>
                    {photo ? (
                    <img
                      src={photo.src}
                      srcSet={photo.srcSet}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-bottom transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                    />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-amber-100">
                        <Icon className="h-16 w-16 text-amber-600/60" aria-hidden="true" />
                      </div>
                    )}
                    <span className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-amber-700 shadow">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-bold text-slate-900">{s.title}</h3>
                    <p className="mt-2 text-slate-600">{s.blurb}</p>
                    <p className="mt-3 w-fit rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-amber-900 ring-1 ring-amber-200">{s.chip}</p>
                    <div className="mt-auto space-y-2 pt-5">
                      <QuoteFlowButton
                        service={s.service}
                        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 font-black text-slate-950 transition-colors hover:bg-amber-400"
                      >
                        Get a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </QuoteFlowButton>
                      <Link href={s.href} className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold text-slate-700 underline-offset-4 hover:text-slate-900 hover:underline">
                        {s.linkText}
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>

      <Reveal className="mt-8">
        <div className="flex flex-col items-center justify-between gap-4 rounded-3xl bg-slate-900 p-6 text-white sm:flex-row sm:p-8">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-500 text-slate-950">
              <CircleHelp className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg font-bold">Not sure which one you need?</p>
              <p className="text-slate-300">Answer a few quick questions by tapping. We confirm everything with you on WhatsApp.</p>
            </div>
          </div>
          <QuoteFlowButton className="flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 font-black text-slate-950 transition-colors hover:bg-amber-100 sm:w-auto">
            Build your quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </QuoteFlowButton>
        </div>
      </Reveal>

      <nav aria-label="More services" className="mt-10">
        <p className="mb-3 text-center font-semibold text-slate-900">More things we do</p>
        <ul className="flex flex-wrap justify-center gap-2">
          {MORE.map((m) => (
            <li key={m.href}>
              <Link href={m.href} className="inline-flex min-h-11 items-center rounded-full border-2 border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:border-amber-500">
                {m.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
