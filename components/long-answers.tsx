import { Plus } from "lucide-react"
import { SITE_URL } from "@/lib/contact"
import type { AnswerSet } from "@/lib/long-answers"
import { ANSWERS_UPDATED, ANSWERS_UPDATED_ISO } from "@/lib/long-answers"

// Long, plain-English answers to the questions people really ask. The page data (JSON-LD) is built from the same text.
export function LongAnswers({ set, id = "questions", tone = "light" }: { set: AnswerSet; id?: string; tone?: "light" | "grey" }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    dateModified: ANSWERS_UPDATED_ISO,
    publisher: { "@type": "LocalBusiness", name: "Granite Carpentry", url: SITE_URL },
    mainEntity: set.items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a.join(" ") } })),
  }

  return (
    <section id={id} className={`scroll-mt-24 py-14 sm:py-16 ${tone === "grey" ? "bg-slate-50" : "bg-white"}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container mx-auto max-w-4xl px-4">
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-amber-700">Straight answers</p>
        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">{set.heading}</h2>
        <p className="mt-3 text-lg text-slate-600">{set.intro}</p>
        <p className="mt-2 text-sm text-slate-500">Written by the Granite Carpentry team. Updated {ANSWERS_UPDATED}.</p>

        <div className="mt-8 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {set.items.map((it, i) => (
            <details key={it.q} open={i < 2} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-4 p-5 hover:bg-slate-50">
                <h3 className="text-lg font-bold leading-snug text-slate-900">{it.q}</h3>
                <Plus className="mt-1 h-5 w-5 shrink-0 text-amber-600 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true" />
              </summary>
              <div className="space-y-3 px-5 pb-6 leading-relaxed text-slate-700">
                {it.a.map((p, k) => (
                  <p key={k}>{p}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
