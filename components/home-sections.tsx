import Link from "next/link"
import { ArrowRight, CheckCircle, ClipboardList, Hammer, MapPin, MessageCircle, ThumbsUp } from "lucide-react"
import { ContactActions } from "@/components/contact-actions"
import { QuoteFlowButton } from "@/components/quote-flow"
import { Reveal } from "@/components/reveal"
import { imgSrc, imgSrcSet, portfolio } from "@/lib/portfolio"
import { CUTOUT_PRICES, DOOR_PRICES, PRICES_UPDATED, rand } from "@/lib/prices"

const eyebrow = "mb-2 text-sm font-bold uppercase tracking-wide text-amber-700"

/* ---------- Recent work ---------- */
const RECENT = [
  "wood-look-kitchen-timber-slat-breakfast-bar-gauteng",
  "tv-wall-unit-marble-look-panel-timber-slats-gauteng",
  "white-kitchen-island-black-sink-gauteng",
  "walk-in-closet-white-shelving-hanging-rails-gauteng",
  "cherry-finish-bedroom-wardrobes-gauteng",
  "black-framed-bi-fold-glass-doors-johannesburg",
]

export function RecentWork() {
  const items = RECENT.map((slug) => portfolio.find((p) => p.slug === slug)).filter((p): p is NonNullable<typeof p> => Boolean(p))
  return (
    <section id="recent-work" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className={eyebrow}>Recent work</p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Real jobs from Sandton, Pretoria, Randburg and beyond</h2>
          <p className="mt-4 text-lg text-slate-600">
            Every photo is one of our own projects. See one you like? Open it and tap Get something like this, and we will send you a price.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.slug}>
              <Reveal delay={(i % 3) * 80}>
                <Link href="/portfolio" className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200 shadow-sm ring-1 ring-slate-900/5 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-500">
                  <img
                    src={imgSrc(item, 800)}
                    srcSet={imgSrcSet(item)}
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    width={item.width}
                    height={item.height}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ backgroundColor: item.color }}
                    className="h-full w-full object-cover object-bottom transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pr-[28%] pt-10 text-white sm:p-4 sm:pr-[28%]">
                    <span className="flex items-center gap-1.5 text-sm font-bold">
                      <MapPin className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                      {item.suburb ?? item.category}
                    </span>
                    <span className="mt-0.5 hidden text-xs opacity-90 sm:block">{item.title}</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/portfolio" className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 font-bold text-white hover:bg-slate-800">
            See all {portfolio.length} photos <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <QuoteFlowButton className="flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-amber-500 px-6 font-bold text-slate-900 hover:bg-amber-50">
            Get a quote for your project
          </QuoteFlowButton>
        </div>
      </div>
    </section>
  )
}

/* ---------- Prices at a glance ---------- */
export function PricesGlance() {
  const cards = [
    { label: "Interior doors", price: rand(DOOR_PRICES.interior), unit: "per standard door", note: `${rand(DOOR_PRICES.callout)} call-out on a single door`, href: "/door-hanging-johannesburg#prices" },
    { label: "Exterior doors", price: rand(DOOR_PRICES.exterior), unit: "per standard door", note: `${rand(DOOR_PRICES.callout)} call-out on a single door`, href: "/door-hanging-johannesburg#prices" },
    { label: "Oven or hob cutout resized", price: `${rand(CUTOUT_PRICES.from)} to ${rand(CUTOUT_PRICES.to)}`, unit: "depends on the number of cutouts", note: "We can come with an electrician", href: "/countertop-cutting-service-gauteng#prices" },
    { label: "Granite worktops", price: "R2,500 to R8,500", unit: "per m², supplied and installed", note: "Depends on the stone you choose", href: "/granite-countertops-prices-johannesburg" },
    { label: "Kitchens", price: "From R50,000", unit: "budget-friendly renovation", note: "Most family kitchens R150,000 to R300,000", href: "/kitchen-renovation-cost-johannesburg" },
  ]
  return (
    <section id="prices" className="scroll-mt-24 bg-slate-900 py-16 text-white sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-amber-400">Clear prices</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Our prices at a glance</h2>
          <p className="mt-4 text-lg text-slate-300">Starting prices you can plan around. Updated {PRICES_UPDATED}. We always confirm your final price with you on WhatsApp.</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {cards.map((c, i) => (
            <li key={c.label}>
              <Reveal className="h-full" delay={i * 70}>
                <Link href={c.href} className="group flex h-full flex-col rounded-2xl bg-white/5 p-5 ring-1 ring-white/15 transition hover:-translate-y-1 hover:bg-white/10 motion-reduce:transform-none motion-reduce:transition-none">
                  <p className="text-sm font-semibold text-slate-300">{c.label}</p>
                  <p className="mt-2 text-2xl font-black leading-tight text-amber-400">{c.price}</p>
                  <p className="mt-1 text-sm text-slate-300">{c.unit}</p>
                  <p className="mt-3 text-sm text-slate-400">{c.note}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-white">
                    See details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- How it works ---------- */
export function HowItWorks() {
  const steps = [
    { icon: ClipboardList, title: "Tell us what you need", text: "Tap Get a quote, send photos on WhatsApp, or call 067 601 4490." },
    { icon: MessageCircle, title: "Get your price on WhatsApp", text: "We confirm the details and the price with you before anything is booked." },
    { icon: Hammer, title: "We do the work", text: "Our team arrives on the day we agreed and gets the job done." },
    { icon: ThumbsUp, title: "You check the finished job", text: "Look it over and tell us if anything needs adjusting." },
  ]
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className={eyebrow}>How it works</p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">From first message to finished job in four steps</h2>
        </div>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal className="h-full" delay={i * 90}>
                <div className="relative h-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
                  <span className="absolute right-5 top-4 text-5xl font-black text-slate-100" aria-hidden="true">{i + 1}</span>
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-slate-950">
                    <s.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="relative mt-4 text-lg font-bold text-slate-900">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="relative mt-2 text-slate-600">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Find your local specialist (keeps every local page linked, without repeating the same text) ---------- */
const SPECIALISTS: { title: string; links: [string, string][] }[] = [
  {
    title: "Drywall installation",
    links: [
      ["Johannesburg", "/drywalling-contractors-johannesburg"], ["Sandton", "/drywall-sandton"], ["Rosebank", "/drywall-rosebank"], ["Bryanston", "/drywall-bryanston"], ["Fourways", "/drywall-fourways"],
      ["Midrand", "/drywall-midrand"], ["Pretoria", "/drywall-pretoria"], ["Centurion", "/drywall-centurion"], ["Edenvale", "/drywall-edenvale"], ["Boksburg", "/drywall-boksburg"], ["Johannesburg South", "/drywall-johannesburg-south"],
    ],
  },
  {
    title: "Ceilings",
    links: [
      ["Ceiling repairs Randburg", "/ceiling-repairs-randburg"], ["Ceiling repairs Sandton", "/ceiling-repairs-sandton"], ["Ceiling repairs Pretoria", "/ceiling-repairs-pretoria"], ["Ceiling repairs Centurion", "/ceiling-repairs-centurion"], ["Ceiling repairs Vereeniging", "/ceiling-repairs-vereeniging"],
      ["Ceiling installation Bryanston", "/ceiling-installation-bryanston"], ["Ceiling installation Edenvale", "/ceiling-installation-edenvale"], ["Suspended ceilings Johannesburg", "/suspended-ceilings-johannesburg"], ["Suspended ceilings Sandton", "/suspended-ceilings-sandton"],
    ],
  },
  {
    title: "Doors by type",
    links: [
      ["Barn doors Johannesburg", "/barn-doors-johannesburg"], ["Barn doors Sandton", "/barn-doors-sandton"], ["Barn doors Cape Town", "/barn-doors-cape-town"], ["Pivot doors Johannesburg", "/pivot-doors-johannesburg"], ["Pivot doors Sandton", "/pivot-doors-sandton"], ["Pivot doors Pretoria", "/pivot-doors-pretoria"],
      ["Security doors Johannesburg", "/security-doors-johannesburg"], ["Security doors Sandton", "/security-doors-sandton"], ["Security doors Pretoria", "/security-doors-pretoria"], ["French doors Sandton", "/french-doors-sandton"], ["Solid wood doors Pretoria", "/solid-wood-doors-pretoria"],
    ],
  },
  {
    title: "Door fitters",
    links: [["Sandton", "/door-fitters-sandton"], ["Johannesburg", "/door-fitters-johannesburg"], ["Pretoria", "/door-fitters-pretoria"], ["Midrand", "/door-fitters-midrand"], ["Centurion", "/door-fitters-centurion"], ["Fourways", "/door-fitters-fourways"], ["Randburg", "/door-fitters-randburg"]],
  },
  {
    title: "Granite installers",
    links: [["Sandton", "/granite-installers-sandton"], ["Pretoria", "/granite-installers-pretoria"], ["Centurion", "/granite-installers-centurion"], ["Fourways", "/granite-installers-fourways"], ["Midrand", "/granite-installers-midrand"], ["Boksburg", "/granite-installers-boksburg"]],
  },
]

export function LocalSpecialists() {
  return (
    <section id="local-specialists" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className={eyebrow}>Near you</p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Find your local specialist page</h2>
          <p className="mt-4 text-lg text-slate-600">Pick your area or the type of work to see prices, photos and answers written for it.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SPECIALISTS.map((g) => (
            <div key={g.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-lg font-bold text-slate-900">{g.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex min-h-10 items-center rounded-full border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-800 transition-colors hover:border-amber-500 hover:bg-amber-50">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Areas, grouped by region ---------- */
const REGIONS: { title: string; slugs: string[] }[] = [
  { title: "Johannesburg & north", slugs: ["johannesburg", "sandton", "randburg", "fourways", "midrand", "johannesburg-south"] },
  { title: "Pretoria & Tshwane", slugs: ["pretoria", "centurion"] },
  { title: "East Rand", slugs: ["edenvale", "kempton-park", "bedfordview", "germiston", "boksburg", "benoni", "springs", "alberton", "nigel", "heidelberg"] },
  { title: "West Rand", slugs: ["roodepoort", "krugersdorp", "carletonville", "westonaria"] },
  { title: "Vaal & south", slugs: ["vereeniging", "vanderbijlpark"] },
]
const RECENT_AREAS = new Set(["sandton", "pretoria", "randburg", "roodepoort", "fourways", "centurion"])

export function AreasByRegion({ areas }: { areas: { name: string; href: string }[] }) {
  const bySlug = new Map(areas.map((a) => [a.href.replace(/^\/areas\//, ""), a]))
  const used = new Set<string>()
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {REGIONS.map((r) => {
          const list = r.slugs.map((s) => ({ slug: s, area: bySlug.get(s) })).filter((x) => x.area)
          list.forEach((x) => used.add(x.slug))
          return (
            <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">{r.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {list.map(({ slug, area }) => (
                  <li key={slug}>
                    <Link href={area!.href} className="group inline-flex min-h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-800 transition-colors hover:border-amber-500 hover:bg-amber-50">
                      <MapPin className="h-4 w-4 text-amber-600" aria-hidden="true" />
                      {area!.name}
                      {RECENT_AREAS.has(slug) && <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-800">Recent</span>}
                    </Link>
                  </li>
                ))}
                {r.title === "Johannesburg & north" && (
                  <li>
                    <Link href="/carpenter-bryanston" className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-800 hover:border-amber-500 hover:bg-amber-50">
                      <MapPin className="h-4 w-4 text-amber-600" aria-hidden="true" />
                      Bryanston
                      <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-800">Recent</span>
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          )
        })}
      </div>
      <div className="mt-8 text-center">
        <Link href="/areas" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-slate-900 px-6 font-bold text-slate-900 hover:bg-slate-900 hover:text-white">
          See all service areas <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

/* ---------- Final call to action ---------- */
export function FinalCta() {
  const checks = ["Free In-Home Consultations", "Instant WhatsApp Quotes", "24/7 Emergency Response", "Licensed, Insured & Guaranteed"]
  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 text-white sm:py-20">
      <div className="container mx-auto max-w-3xl px-4 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">Ready to Transform Your Home or Business?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
          Get your free, no-obligation consultation and a clear quote. Tell us about your carpentry, plumbing, granite or door project, and we will reply on WhatsApp. Available 24/7 for emergency services across Johannesburg and Gauteng.
        </p>
        <div className="mt-8 text-left">
          <ContactActions tone="dark" />
        </div>
        <QuoteFlowButton className="mt-5 inline-flex min-h-12 items-center gap-2 font-bold text-amber-300 underline-offset-4 hover:underline">
          Or build your quote in a few taps <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </QuoteFlowButton>
        <ul className="mt-8 grid grid-cols-1 gap-3 text-sm text-slate-300 sm:grid-cols-2">
          {checks.map((c) => (
            <li key={c} className="flex items-center justify-center gap-2">
              <CheckCircle className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
