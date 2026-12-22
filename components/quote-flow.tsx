"use client"

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react"
import {
  ArrowLeft,
  ArrowRight,
  Archive,
  Check,
  CircleHelp,
  CookingPot,
  DoorOpen,
  Gem,
  Layers,
  Phone,
  Store,
  Trees,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react"
import { Modal } from "@/components/modal"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { CONTACT, SITE_URL, whatsappLink } from "@/lib/contact"
import { CUTOUT_PRICES, DOOR_PRICES, rand } from "@/lib/prices"

export interface QuoteProject {
  title: string
  image: string // path such as /portfolio/photo-1200.webp
  category?: string
}

type Answers = Record<string, string | string[]>
interface Opt {
  value: string
  hint?: string
  icon?: LucideIcon
}
interface Step {
  id: string
  label: string
  title: string
  help: string
  type: "single" | "multi" | "area" | "name"
  options?: Opt[]
  tiles?: boolean // big square cards with an icon
  skipWithProject?: boolean
  none?: string // in a multi list, this choice clears the others
}

const TAP = "Tap one. We take you to the next question by ourselves."
const TAP_ALL = "Tap all that apply, then press Next."
const o = (...values: string[]): Opt[] => values.map((value) => ({ value }))

const SERVICES: Opt[] = [
  { value: "Doors", icon: DoorOpen, hint: "Hang, fit or supply" },
  { value: "Kitchen", icon: CookingPot, hint: "New, refit or repair" },
  { value: "Built-in cupboards", icon: Archive, hint: "Wardrobes, TV units, shelves" },
  { value: "Granite & oven cutouts", icon: Gem, hint: "Worktops and cutouts" },
  { value: "Ceilings & drywall", icon: Layers, hint: "New or repairs" },
  { value: "Plumbing", icon: Wrench, hint: "Leaks, geysers and more" },
  { value: "Decking & flooring", icon: Trees, hint: "Wood, laminate, vinyl" },
  { value: "Shop or office fit-out", icon: Store, hint: "Shops, salons, offices" },
  { value: "Something else", icon: CircleHelp, hint: "Tell us on WhatsApp" },
]
const SERVICE_ICON = Object.fromEntries(SERVICES.map((s) => [s.value, s.icon!])) as Record<string, LucideIcon>

const SERVICE_FOR_CATEGORY: Record<string, string> = {
  Kitchens: "Kitchen",
  "Built-in cupboards": "Built-in cupboards",
  "Interior doors": "Doors",
  "Exterior doors": "Doors",
  "Barn & sliding doors": "Doors",
  "Locks & handles": "Doors",
  "Ceilings & drywall": "Ceilings & drywall",
  Shopfitting: "Shop or office fit-out",
}

const AREAS = ["Sandton", "Randburg", "Midrand", "Pretoria", "Centurion", "Roodepoort", "Boksburg", "Kempton Park", "Edenvale", "Fourways", "Johannesburg", "Soweto"]
const SIZES: Opt[] = [
  { value: "Small", hint: "A small room or space" },
  { value: "Medium", hint: "A normal family space" },
  { value: "Large", hint: "A big space" },
]

const single = (id: string, label: string, title: string, options: Opt[], extra: Partial<Step> = {}): Step => ({ id, label, title, help: TAP, type: "single", options, ...extra })

function branch(service: string, a: Answers): Step[] {
  switch (service) {
    case "Doors":
      return [
        single("doors.position", "Door position", "Which doors are they?", [
          { value: "Interior doors", hint: "Inside the house" },
          { value: "Exterior doors", hint: "Front, back or patio" },
          { value: "Both interior and exterior" },
        ]),
        single("doors.supply", "Supply or install", "Do you need the doors supplied, or just fitted?", [
          { value: "Install only", hint: "I already have the doors" },
          { value: "Supply and install", hint: "Please get the doors for me" },
          { value: "Not sure yet" },
        ]),
        {
          id: "doors.types",
          label: "Door type",
          title: "What type of doors?",
          help: TAP_ALL,
          type: "multi",
          skipWithProject: true,
          none: "Not sure yet",
          options: [
            { value: "Standard hinged door", hint: "Opens on hinges" },
            { value: "Double or French doors", hint: "Two doors that open together" },
            { value: "Barn or sliding door", hint: "Slides along a rail" },
            { value: "Pivot door", hint: "Turns on a pivot, often a wide entrance" },
            { value: "Stable (split) door", hint: "Top and bottom open separately" },
            { value: "Security door", hint: "Steel door or burglar-bar gate" },
            { value: "Bi-fold or folding doors", hint: "Glass panels that fold back" },
            { value: "Not sure yet" },
          ],
        },
        single("doors.count", "Number of doors", "How many doors?", o("1 door", "2 doors", "3 doors", "4 or more doors")),
      ]
    case "Kitchen": {
      const repairs = a["kitchen.job"] === "Repairs or small fixes"
      const steps: Step[] = [
        single("kitchen.job", "Kitchen job", "What kitchen job is it?", [
          { value: "New kitchen" },
          { value: "Refit my existing kitchen", hint: "New doors, units or layout" },
          { value: "Repairs or small fixes" },
          { value: "Worktops only" },
        ]),
        single("kitchen.style", "Style", "Which style do you like?", o("Shaker (framed doors)", "Modern flat doors", "Wood-look finish", "Not sure yet"), { skipWithProject: true }),
      ]
      if (!repairs) {
        steps.push(single("kitchen.worktop", "Worktop", "Which worktop?", o("Granite", "Quartz", "Laminate", "I already have one", "Not sure yet")))
        steps.push(single("kitchen.size", "Kitchen size", "How big is the kitchen?", [{ value: "Small", hint: "Galley or flat kitchen" }, { value: "Medium", hint: "Family kitchen" }, { value: "Large", hint: "Big kitchen or island" }, { value: "Not sure yet" }]))
        steps.push(single("kitchen.budget", "Budget", "Do you have a budget in mind?", o("Under R50,000", "R50,000 to R150,000", "R150,000 to R300,000", "R300,000 or more", "Not sure yet")))
      }
      return steps
    }
    case "Built-in cupboards":
      return [
        single("cupboards.where", "Room", "Where will they go?", o("Bedroom wardrobe", "Walk-in closet", "TV unit or living room", "Study or home office", "Laundry or pantry", "Dressing table", "Somewhere else")),
        single("cupboards.style", "Style", "Which style do you like?", o("Shaker (framed doors)", "Modern flat doors", "Glass-fronted display", "Not sure yet"), { skipWithProject: true }),
        single("cupboards.size", "Size", "How big is the job?", o("One section", "One full wall", "More than one wall", "Not sure yet")),
      ]
    case "Granite & oven cutouts": {
      const job = a["granite.job"]
      const steps: Step[] = [
        single("granite.job", "Granite job", "What do you need?", [
          { value: "Oven or hob cutout resized", hint: "My new oven or hob does not fit" },
          { value: "New worktop, supplied and fitted" },
          { value: "New sink or hob cutout" },
          { value: "Something else" },
        ]),
      ]
      if (job === "Oven or hob cutout resized" || job === "New sink or hob cutout") {
        steps.push(single("granite.cutouts", "Cutouts", "How many cutouts?", o("1 cutout", "2 cutouts", "3 or more cutouts")))
        steps.push(single("granite.electrician", "Electrician", "Do you have an electrician?", [{ value: "I have an electrician" }, { value: "Please bring one", hint: "We can come with one" }, { value: "Not needed" }]))
      }
      if (job === "New worktop, supplied and fitted") {
        steps.push(single("granite.stone", "Stone", "Which stone?", o("Granite", "Quartz", "Not sure yet")))
        steps.push(single("granite.old", "Old worktop", "What about the old worktop?", o("Remove the old worktop too", "There is no old worktop", "Not sure yet")))
      }
      return steps
    }
    case "Ceilings & drywall":
      return [
        single("ceilings.job", "Ceiling job", "What do you need?", o("New ceiling", "Ceiling repair", "Drywall partition wall", "Suspended office ceiling")),
        single("ceilings.property", "Property", "What kind of property?", o("House or flat", "Office or shop", "Not sure yet")),
        single("ceilings.size", "Size", "How big is the job?", o("One room", "A few rooms", "The whole property")),
      ]
    case "Plumbing":
      return [single("plumbing.job", "Plumbing job", "What is the problem?", o("Leak or burst pipe", "Geyser", "Blocked drain or toilet", "Kitchen or bathroom plumbing", "Something else"))]
    case "Decking & flooring":
      return [
        single("decking.job", "Job", "What do you need?", o("Wooden decking", "Laminate or vinyl flooring", "Repair existing")),
        single("decking.size", "Size", "How big is the area?", SIZES),
      ]
    case "Shop or office fit-out":
      return [
        single("shop.job", "Fit-out", "What do you need?", o("Shop fit-out", "Salon fit-out", "Office partitions and ceilings", "Something else")),
        single("shop.size", "Size", "How big is the space?", SIZES),
      ]
    default:
      return []
  }
}

function buildSteps(a: Answers, project?: QuoteProject, locked = false): Step[] {
  const service = project ? SERVICE_FOR_CATEGORY[project.category ?? ""] ?? "Something else" : (a.service as string | undefined)
  const steps: Step[] = []
  if (!project && !locked) {
    steps.push(single("service", "Service", "What do you need done?", SERVICES, { tiles: true }))
    if (!service) return steps
  }
  steps.push(...branch(service!, a).filter((s) => !(project && s.skipWithProject)))
  steps.push({
    id: "photos",
    label: "Photos I will send",
    title: service === "Doors" ? "Will you send photos of the doors?" : "Will you send photos?",
    help: "Photos help us quote faster. You add them in WhatsApp after you press send. " + TAP_ALL,
    type: "multi",
    none: "No photos right now",
    options:
      service === "Doors"
        ? [{ value: "The doors I have now", hint: "So we can see what needs fitting" }, { value: "The doors I want", hint: "The style you like" }, { value: "Measurements" }, { value: "No photos right now" }]
        : [{ value: "The space as it is now" }, { value: "The style I like" }, { value: "Measurements or a plan" }, { value: "No photos right now" }],
  })
  steps.push({ id: "area", label: "Where", title: "Where is the job?", help: "Tap your area, or type it. Tapping takes you on by itself.", type: "area" })
  steps.push(single("when", "When", "How soon do you need it?", [{ value: "Emergency, today", hint: "Calling is fastest" }, { value: "This week" }, { value: "This month" }, { value: "Just planning" }]))
  steps.push({ id: "name", label: "Name", title: "What is your name?", help: "You can skip this. We will see your WhatsApp name.", type: "name" })
  return steps
}

const text = (v: string | string[] | undefined) => (Array.isArray(v) ? v.join(", ") : (v ?? "").trim())

// A rough price, only when we are sure of it. We always confirm on WhatsApp.
function estimate(a: Answers): { value: string; note: string } | null {
  if (a.service === "Doors") {
    const pos = a["doors.position"]
    const types = a["doors.types"] as string[] | undefined
    const n = parseInt(String(a["doors.count"] ?? ""), 10)
    if (a["doors.supply"] === "Install only" && (pos === "Interior doors" || pos === "Exterior doors") && types?.length === 1 && types[0] === "Standard hinged door" && n >= 1) {
      const unit = pos === "Interior doors" ? DOOR_PRICES.interior : DOOR_PRICES.exterior
      const total = n * unit + (n === 1 ? DOOR_PRICES.callout : 0)
      const more = String(a["doors.count"]).startsWith("4")
      return {
        value: (more ? "From " : "") + rand(total),
        note: n === 1 ? `${rand(unit)} + ${rand(DOOR_PRICES.callout)} call-out, standard door` : `${rand(unit)} per standard door, no call-out fee`,
      }
    }
  }
  if (a.service === "Granite & oven cutouts" && a["granite.job"] === "Oven or hob cutout resized") {
    return { value: `${rand(CUTOUT_PRICES.from)} to ${rand(CUTOUT_PRICES.to)}`, note: "depends on how many cutouts" }
  }
  return null
}

function QuoteFlow({ open, onClose, project, service: fixedService }: { open: boolean; onClose: () => void; project?: QuoteProject; service?: string }) {
  const [answers, setAnswers] = useState<Answers>({})
  const [index, setIndex] = useState(0)
  const [sent, setSent] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>()

  const full: Answers = useMemo(() => ({ ...answers, ...(project ? { service: SERVICE_FOR_CATEGORY[project.category ?? ""] ?? "Something else" } : fixedService ? { service: fixedService } : {}) }), [answers, project, fixedService])
  const steps = useMemo(() => buildSteps(full, project, Boolean(fixedService)), [full, project, fixedService])
  const total = steps.length
  const at = Math.min(index, total)
  const onReview = at >= total
  const step = onReview ? undefined : steps[at]
  const service = full.service as string | undefined
  const ServiceIcon = service ? SERVICE_ICON[service] : undefined
  const emergency = full.when === "Emergency, today"
  const price = estimate(full)

  useEffect(() => {
    if (open) {
      setAnswers({})
      setIndex(0)
      setSent(false)
    }
    return () => clearTimeout(timer.current)
  }, [open, project?.title, fixedService])

  useEffect(() => {
    if (!open) return
    const id = setTimeout(() => (step?.type === "area" || step?.type === "name" ? input.current : heading.current)?.focus(), 90)
    return () => clearTimeout(id)
  }, [open, step?.id, onReview, sent])

  const set = (id: string, value: string | string[]) => setAnswers((a) => ({ ...a, [id]: value }))
  const next = (delay = 0) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setIndex((i) => i + 1), delay)
  }
  const back = () => {
    clearTimeout(timer.current)
    setSent(false)
    setIndex(Math.max(0, at - 1))
  }

  const pickOne = (value: string) => {
    set(step!.id, value)
    next(200)
  }
  const toggle = (value: string) => {
    const now = (answers[step!.id] as string[] | undefined) ?? []
    let list: string[]
    if (value === step!.none) list = now.includes(value) ? [] : [value]
    else list = (now.includes(value) ? now.filter((v) => v !== value) : [...now, value]).filter((v) => v !== step!.none)
    set(step!.id, list)
  }
  const submitText = (event: FormEvent) => {
    event.preventDefault()
    if (step!.type === "area" && !text(answers.area)) return
    next()
  }

  const photosPicked = ((full.photos as string[] | undefined) ?? []).filter((p) => p !== "No photos right now")
  const rows: [string, string][] = []
  if (project) rows.push(["Style I like", project.title])
  for (const s of steps) {
    const v = text(full[s.id])
    if (s.id !== "service" && v) rows.push([s.label, v])
  }
  const lines = [
    "*Granite Carpentry job card*",
    ...(service ? [`Service: ${service}`] : []),
    ...(project ? [`Style I like: ${project.title}`, `Photo: ${SITE_URL}${project.image}`] : []),
    ...rows.filter(([k]) => k !== "Style I like").map(([k, v]) => `${k}: ${v}`),
    ...(price ? [`Rough price shown: ${price.value} (${price.note})`] : []),
    ...(photosPicked.length ? ["I will send my photos in this chat."] : []),
  ]
  const link = whatsappLink(lines.join("\n"))

  const send = () => {
    const w = window as typeof window & { gtag?: (...args: unknown[]) => void }
    w.gtag?.("event", "quote_click", { page_path: window.location.pathname, source: project ? "portfolio" : "quote_flow", service })
    window.open(link, "_blank", "noopener,noreferrer")
    setSent(true)
  }

  const callBox = (
    <a href={CONTACT.tel} className="flex min-h-14 items-center justify-center gap-2 rounded-xl border-2 border-amber-500 bg-amber-50 px-4 font-black text-slate-950">
      <Phone className="h-5 w-5" aria-hidden="true" /> Emergency? Call {CONTACT.phoneDisplay}
    </a>
  )

  const choice = (opt: Opt, selected: boolean, onClick: () => void, multi: boolean, tile?: boolean) => {
    const Icon = opt.icon
    return (
      <button
        key={opt.value}
        type="button"
        aria-pressed={selected}
        onClick={onClick}
        className={`group relative flex w-full items-center gap-3 rounded-2xl border-2 p-4 text-left transition duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 motion-reduce:transition-none ${
          tile ? "flex-col justify-center px-3 py-4 text-center" : ""
        } ${selected ? "border-amber-500 bg-amber-50 shadow-sm" : "border-slate-200 bg-white hover:border-amber-400 hover:bg-amber-50/40"}`}
      >
        {Icon && (
          <span className={`flex shrink-0 items-center justify-center rounded-full transition-colors ${tile ? "h-11 w-11" : "h-11 w-11"} ${selected ? "bg-amber-500 text-slate-950" : "bg-slate-100 text-slate-700 group-hover:bg-amber-100"}`}>
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block font-bold leading-snug text-slate-900">{opt.value}</span>
          {opt.hint && <span className="mt-0.5 block text-sm font-normal leading-snug text-slate-600">{opt.hint}</span>}
        </span>
        {!tile && (
          <span className={`flex h-6 w-6 shrink-0 items-center justify-center border-2 transition-colors ${multi ? "rounded-md" : "rounded-full"} ${selected ? "border-amber-500 bg-amber-500 text-slate-950" : "border-slate-300"}`}>
            {selected && <Check className="h-4 w-4" aria-hidden="true" />}
          </span>
        )}
        {tile && selected && (
          <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-slate-950">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        )}
      </button>
    )
  }

  const title = (t: string) => (
    <h2 ref={heading} tabIndex={-1} className="text-2xl font-black leading-tight text-slate-900 focus:outline-none">
      {t}
    </h2>
  )

  let body: ReactNode = null
  if (sent) {
    body = (
      <div className="space-y-4">
        {title("Almost done")}
        <p className="text-slate-700">
          WhatsApp is opening with your job card. <strong>Press send there</strong> and we will reply with your quote.
        </p>
        {photosPicked.length > 0 && (
          <p className="rounded-xl bg-amber-50 p-4 text-slate-800">
            <strong>Then add your photos:</strong> in WhatsApp, tap the + (or the paperclip) next to the message box and pick your photos.
          </p>
        )}
        {emergency && callBox}
        <p className="text-sm text-slate-600">
          Nothing happened?{" "}
          <a href={link} target="_blank" rel="noopener noreferrer" data-no-track className="font-bold underline">
            Open WhatsApp again
          </a>
          .
        </p>
        <button type="button" onClick={onClose} className="min-h-14 w-full rounded-xl bg-slate-900 px-4 font-bold text-white">
          Close
        </button>
        <p className="text-sm text-slate-600">Close shuts this window and takes you back to the page.</p>
      </div>
    )
  } else if (onReview) {
    body = (
      <div className="space-y-4">
        {title("Your job card")}
        <dl className="divide-y divide-slate-200 rounded-2xl border-2 border-slate-900">
          {service && (
            <div className="flex gap-4 px-4 py-3">
              <dt className="w-24 shrink-0 text-sm text-slate-600">Service</dt>
              <dd className="min-w-0 break-words text-sm font-bold text-slate-900">{service}</dd>
            </div>
          )}
          {rows.map(([k, v]) => (
            <div key={k} className="flex gap-4 px-4 py-3">
              <dt className="w-24 shrink-0 text-sm text-slate-600">{k}</dt>
              <dd className="min-w-0 break-words text-sm font-bold text-slate-900">{v}</dd>
            </div>
          ))}
        </dl>
        {price && (
          <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-4">
            <p className="text-sm font-semibold text-slate-700">Rough price</p>
            <p className="text-3xl font-black text-slate-900">{price.value}</p>
            <p className="text-sm text-slate-700">{price.note}. We confirm your final price on WhatsApp.</p>
          </div>
        )}
        {emergency && callBox}
        <button type="button" onClick={send}
          className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-lg font-black text-slate-950 transition-transform hover:-translate-y-0.5 motion-reduce:transition-none">
          <WhatsAppIcon className="h-6 w-6" /> Send on WhatsApp
        </button>
        <p className="text-sm text-slate-600">
          Send on WhatsApp opens WhatsApp with this job card already typed. You only press send. We confirm everything with you there. Back lets you change an answer.
        </p>
      </div>
    )
  } else if (step!.type === "single" || step!.type === "multi") {
    const multi = step!.type === "multi"
    const chosen = full[step!.id]
    const list = (Array.isArray(chosen) ? chosen : []) as string[]
    body = (
      <div className="space-y-4">
        {title(step!.title)}
        <div role="group" aria-label={step!.title} className={step!.tiles ? "grid grid-cols-2 gap-3" : "grid gap-3 sm:grid-cols-1"}>
          {step!.options!.map((opt, i) => {
            const selected = multi ? list.includes(opt.value) : chosen === opt.value
            const lastOdd = step!.tiles && i === step!.options!.length - 1 && step!.options!.length % 2 === 1
            return (
              <div key={opt.value} className={lastOdd ? "col-span-2" : ""}>
                {choice(opt, selected, () => (multi ? toggle(opt.value) : pickOne(opt.value)), multi, step!.tiles)}
              </div>
            )
          })}
        </div>
        {multi && (
          <button type="button" onClick={() => next()} disabled={list.length === 0}
            className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">
            Next <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
        <p className="text-sm text-slate-600">{step!.help}</p>
      </div>
    )
  } else if (step!.type === "area") {
    body = (
      <form onSubmit={submitText} className="space-y-4">
        {title(step!.title)}
        <div role="group" aria-label="Popular areas" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {AREAS.map((area) => (
            <button key={area} type="button" aria-pressed={full.area === area}
              onClick={() => {
                set("area", area)
                next(200)
              }}
              className={`min-h-12 rounded-xl border-2 px-3 text-sm font-bold transition active:scale-[0.98] motion-reduce:transition-none ${full.area === area ? "border-amber-500 bg-amber-50 text-slate-900" : "border-slate-200 bg-white text-slate-800 hover:border-amber-400"}`}>
              {area}
            </button>
          ))}
        </div>
        <div>
          <label htmlFor="quote-input" className="mb-1.5 block text-sm font-bold text-slate-900">Other suburb or town</label>
          <input id="quote-input" ref={input} value={AREAS.includes(text(full.area)) ? "" : text(full.area)} onChange={(e) => set("area", e.target.value)}
            autoComplete="address-level2" placeholder="Type it here, for example Bryanston"
            className="block min-h-14 w-full rounded-xl border-2 border-slate-300 bg-white px-4 text-base text-slate-900 focus:border-amber-500 focus:outline-none" />
        </div>
        <button type="submit" disabled={!text(full.area)}
          className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">
          Next <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
        <p className="text-sm text-slate-600">{step!.help}</p>
      </form>
    )
  } else {
    body = (
      <form onSubmit={submitText} className="space-y-4">
        {title(step!.title)}
        <div>
          <label htmlFor="quote-input" className="mb-1.5 block text-sm font-bold text-slate-900">Your name</label>
          <input id="quote-input" ref={input} value={text(full.name)} onChange={(e) => set("name", e.target.value)} autoComplete="name"
            placeholder="For example: Thabo"
            className="block min-h-14 w-full rounded-xl border-2 border-slate-300 bg-white px-4 text-base text-slate-900 focus:border-amber-500 focus:outline-none" />
        </div>
        <button type="submit" disabled={!text(full.name)}
          className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">
          See my job card <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => { set("name", ""); next() }} className="min-h-11 w-full font-semibold text-slate-700 underline-offset-4 hover:underline">
          Skip this
        </button>
        <p className="text-sm text-slate-600">See my job card shows everything before you send it. Skip this goes straight to your job card without a name.</p>
      </form>
    )
  }

  const pct = sent || onReview ? 100 : service ? (at / total) * 100 + 6 : 6

  return (
    <Modal open={open} onClose={onClose} label="Quote request" className="max-w-lg rounded-t-3xl bg-white shadow-2xl md:rounded-3xl">
      <div className="max-h-[92dvh] overflow-y-auto p-6 pb-8">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-slate-600" aria-live="polite">
            {ServiceIcon && (
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-800">
                <ServiceIcon className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
            {sent ? "Sent" : onReview ? "Check it, then send" : service ? `${service} · Question ${at + 1} of ${total}` : "Question 1"}
          </p>
          <button type="button" onClick={onClose} aria-label="Close this window" className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100">
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="mb-6 h-2 rounded-full bg-slate-200" aria-hidden="true">
          <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${pct}%` }} />
        </div>
        <div key={`${step?.id ?? "review"}-${sent}`} className="duration-300 animate-in fade-in slide-in-from-right-4 motion-reduce:animate-none">
          {body}
        </div>
        {at > 0 && !sent && (
          <button type="button" onClick={back} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-slate-700 underline-offset-4 hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
          </button>
        )}
      </div>
    </Modal>
  )
}

// A button you can place anywhere. It opens the questions.
export function QuoteFlowButton({ children, className, project, service }: { children: ReactNode; className?: string; project?: QuoteProject; service?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      <QuoteFlow open={open} onClose={() => setOpen(false)} project={project} service={service} />
    </>
  )
}

export { QuoteFlow }
