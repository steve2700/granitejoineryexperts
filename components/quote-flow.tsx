"use client"

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { Modal } from "@/components/modal"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { SITE_URL, whatsappLink } from "@/lib/contact"

export interface QuoteProject {
  title: string
  image: string // path such as /portfolio/photo-1200.webp
}

type StepId = "need" | "area" | "when" | "name" | "review"

const NEEDS = ["Kitchen", "Built-in cupboards", "Doors", "Granite or quartz tops", "Ceilings or drywall", "Plumbing", "Something else"]
const WHENS = ["Emergency, today", "This week", "This month", "Just planning"]

const option =
  "min-h-14 rounded-xl border-2 px-4 py-3 text-left text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"

function QuoteFlow({ open, onClose, project }: { open: boolean; onClose: () => void; project?: QuoteProject }) {
  const steps: StepId[] = project ? ["area", "when", "name", "review"] : ["need", "area", "when", "name", "review"]
  const [index, setIndex] = useState(0)
  const [sent, setSent] = useState(false)
  const [answers, setAnswers] = useState({ need: "", area: "", when: "", name: "" })
  const heading = useRef<HTMLHeadingElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>()

  // Start fresh every time it opens
  useEffect(() => {
    if (open) {
      setIndex(0)
      setSent(false)
      setAnswers({ need: "", area: "", when: "", name: "" })
    }
    return () => clearTimeout(timer.current)
  }, [open, project?.title])

  const step = steps[index]
  const questions = steps.length - 1

  // Move the cursor to the new question (the text box, or the question itself)
  useEffect(() => {
    if (!open) return
    const id = setTimeout(() => (step === "area" || step === "name" ? input.current : heading.current)?.focus(), 80)
    return () => clearTimeout(id)
  }, [open, step, sent])

  const go = (to: number) => {
    setSent(false)
    setIndex(Math.max(0, Math.min(steps.length - 1, to)))
  }

  const pick = (key: "need" | "when", value: string) => {
    setAnswers((a) => ({ ...a, [key]: value }))
    clearTimeout(timer.current)
    timer.current = setTimeout(() => go(index + 1), 180)
  }

  const submitText = (event: FormEvent) => {
    event.preventDefault()
    if (step === "area" && answers.area.trim()) go(index + 1)
    if (step === "name" && answers.name.trim()) go(index + 1)
  }

  const lines = [
    "*Granite Carpentry job card*",
    ...(project
      ? ["Job: Something like this one", `Style: ${project.title}`, `Photo: ${SITE_URL}${project.image}`]
      : [`Job: ${answers.need}`]),
    `Where: ${answers.area.trim()}`,
    `When: ${answers.when}`,
    `Name: ${answers.name.trim()}`,
  ]
  const link = whatsappLink(lines.join("\n"))

  const send = () => {
    const w = window as typeof window & { gtag?: (...args: unknown[]) => void }
    w.gtag?.("event", "quote_click", { page_path: window.location.pathname, source: project ? "portfolio" : "quote_flow" })
    window.open(link, "_blank", "noopener,noreferrer")
    setSent(true)
  }

  const rows: [string, string][] = [
    ...(project ? ([["Style", project.title]] as [string, string][]) : ([["Job", answers.need]] as [string, string][])),
    ["Where", answers.area.trim()],
    ["When", answers.when],
    ["Name", answers.name.trim()],
  ]

  let body: ReactNode = null
  if (sent) {
    body = (
      <div className="space-y-4">
        <h2 ref={heading} tabIndex={-1} className="text-2xl font-black text-slate-900 focus:outline-none">
          Almost done
        </h2>
        <p className="text-slate-700">
          WhatsApp is opening with your job card. <strong>Press send there</strong> and we will reply with your quote.
        </p>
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
  } else if (step === "need") {
    body = (
      <div className="space-y-4">
        <h2 ref={heading} tabIndex={-1} className="text-2xl font-black text-slate-900 focus:outline-none">
          What do you need done?
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {NEEDS.map((n) => (
            <button key={n} type="button" aria-pressed={answers.need === n} onClick={() => pick("need", n)}
              className={`${option} ${answers.need === n ? "border-amber-500 bg-amber-500 text-slate-950" : "border-slate-200 bg-white text-slate-900 hover:border-amber-500"}`}>
              {n}
            </button>
          ))}
        </div>
        <p className="text-sm text-slate-600">Tap one. We take you to the next question by ourselves.</p>
      </div>
    )
  } else if (step === "when") {
    body = (
      <div className="space-y-4">
        <h2 ref={heading} tabIndex={-1} className="text-2xl font-black text-slate-900 focus:outline-none">
          How soon do you need it?
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {WHENS.map((n) => (
            <button key={n} type="button" aria-pressed={answers.when === n} onClick={() => pick("when", n)}
              className={`${option} ${answers.when === n ? "border-amber-500 bg-amber-500 text-slate-950" : "border-slate-200 bg-white text-slate-900 hover:border-amber-500"}`}>
              {n}
            </button>
          ))}
        </div>
        <p className="text-sm text-slate-600">Tap one. We take you to the next question by ourselves.</p>
      </div>
    )
  } else if (step === "area" || step === "name") {
    const isArea = step === "area"
    const value = isArea ? answers.area : answers.name
    body = (
      <form onSubmit={submitText} className="space-y-4">
        <h2 ref={heading} tabIndex={-1} className="text-2xl font-black text-slate-900 focus:outline-none">
          {isArea ? "Where is the job?" : "What is your name?"}
        </h2>
        <div>
          <label htmlFor="quote-input" className="mb-1.5 block text-sm font-bold text-slate-900">
            {isArea ? "Your suburb or town" : "Your name"}
          </label>
          <input
            id="quote-input"
            ref={input}
            value={value}
            onChange={(e) => setAnswers((a) => ({ ...a, [isArea ? "area" : "name"]: e.target.value }))}
            autoComplete={isArea ? "address-level2" : "name"}
            placeholder={isArea ? "For example: Sandton" : "For example: Thabo"}
            className="block min-h-14 w-full rounded-xl border-2 border-slate-300 bg-white px-4 text-base text-slate-900 focus:border-amber-500 focus:outline-none"
          />
        </div>
        <button type="submit" disabled={!value.trim()}
          className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">
          {isArea ? "Next" : "See my job card"} <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
        <p className="text-sm text-slate-600">
          {isArea ? "Next takes you to the following question." : "See my job card shows everything before you send it."}
        </p>
      </form>
    )
  } else {
    body = (
      <div className="space-y-4">
        <h2 ref={heading} tabIndex={-1} className="text-2xl font-black text-slate-900 focus:outline-none">
          Your job card
        </h2>
        <dl className="divide-y divide-slate-200 rounded-xl border-2 border-slate-900">
          {rows.map(([k, v]) => (
            <div key={k} className="flex gap-4 px-4 py-3">
              <dt className="w-16 shrink-0 text-sm text-slate-600">{k}</dt>
              <dd className="min-w-0 break-words text-sm font-bold text-slate-900">{v}</dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={send}
          className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-lg font-black text-slate-950 transition-transform hover:-translate-y-0.5 motion-reduce:transition-none">
          <WhatsAppIcon className="h-6 w-6" /> Send on WhatsApp
        </button>
        <p className="text-sm text-slate-600">
          Send on WhatsApp opens WhatsApp with this job card already typed. You only press send. Back lets you change an answer.
        </p>
      </div>
    )
  }

  return (
    <Modal open={open} onClose={onClose} label="Quote request" className="max-w-lg rounded-t-3xl bg-white shadow-2xl md:rounded-3xl">
      <div className="max-h-[92dvh] overflow-y-auto p-6 pb-8">
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="text-sm font-semibold text-slate-600" aria-live="polite">
            {sent ? "Sent" : step === "review" ? "Check it, then send" : `Question ${index + 1} of ${questions}`}
          </p>
          <button type="button" onClick={onClose} aria-label="Close this window" className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100">
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="mb-6 h-2 rounded-full bg-slate-200" aria-hidden="true">
          <div className="h-full rounded-full bg-amber-500 transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${sent || step === "review" ? 100 : (index / questions) * 100 + 8}%` }} />
        </div>
        <div key={`${step}-${sent}`} className="duration-300 animate-in fade-in slide-in-from-right-4 motion-reduce:animate-none">
          {body}
        </div>
        {index > 0 && !sent && (
          <button type="button" onClick={() => go(index - 1)} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-slate-700 underline-offset-4 hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
          </button>
        )}
      </div>
    </Modal>
  )
}

// A button you can place anywhere. It opens the questions.
export function QuoteFlowButton({ children, className, project }: { children: ReactNode; className?: string; project?: QuoteProject }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      <QuoteFlow open={open} onClose={() => setOpen(false)} project={project} />
    </>
  )
}

export { QuoteFlow }
