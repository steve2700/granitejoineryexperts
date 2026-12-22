import { Phone } from "lucide-react"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { CONTACT, SITE_URL, whatsappLink } from "@/lib/contact"
import { DOOR_PRICES, PRICES_UPDATED, doorExamples, rand } from "@/lib/prices"

export function DoorPrices() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Standard door hanging",
    serviceType: "Door hanging",
    areaServed: "Gauteng",
    provider: { "@type": "LocalBusiness", name: "Granite Carpentry", url: SITE_URL, telephone: "+27676014490" },
    offers: [
      { "@type": "Offer", name: "Standard interior door hanging", price: String(DOOR_PRICES.interior), priceCurrency: "ZAR", description: `Per door. A ${rand(DOOR_PRICES.callout)} call-out fee applies to single-door jobs.` },
      { "@type": "Offer", name: "Standard exterior door hanging", price: String(DOOR_PRICES.exterior), priceCurrency: "ZAR", description: `Per door. A ${rand(DOOR_PRICES.callout)} call-out fee applies to single-door jobs.` },
    ],
  }

  return (
    <section id="prices" className="scroll-mt-24 bg-white py-14 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-amber-700">Clear prices</p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Door hanging prices</h2>
          <p className="mt-3 text-lg text-slate-600">
            Fixed prices for standard doors. Prices updated {PRICES_UPDATED}.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border-2 border-slate-900 p-6">
              <p className="font-semibold text-slate-600">Standard interior door</p>
              <p className="mt-1 text-4xl font-black text-slate-900">{rand(DOOR_PRICES.interior)}</p>
              <p className="text-slate-600">per door</p>
            </div>
            <div className="rounded-2xl border-2 border-slate-900 p-6">
              <p className="font-semibold text-slate-600">Standard exterior door</p>
              <p className="mt-1 text-4xl font-black text-slate-900">{rand(DOOR_PRICES.exterior)}</p>
              <p className="text-slate-600">per door</p>
            </div>
          </div>

          <p className="mt-4 rounded-xl bg-amber-50 p-4 text-slate-800">
            <strong>Call-out fee: {rand(DOOR_PRICES.callout)}</strong> when we come for one door only. Two or more doors:
            no call-out fee.
          </p>

          <h3 className="mt-8 text-xl font-bold text-slate-900">What it adds up to</h3>
          <div className="mt-3 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200">
            {doorExamples.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-4 px-4 py-3">
                <div>
                  <p className="font-semibold text-slate-900">{row.label}</p>
                  <p className="text-sm text-slate-600">{row.note}</p>
                </div>
                <p className="whitespace-nowrap text-lg font-black text-slate-900">{rand(row.total)}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-slate-700">
            <strong>Not a standard door?</strong> Prices change with the door. Send us a photo and we will tell you the price.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink("Hi Granite Carpentry, I need doors hung. How many doors, and are they interior or exterior? I will send photos.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 font-black text-slate-950"
            >
              <WhatsAppIcon className="h-6 w-6" /> Send a photo on WhatsApp
            </a>
            <a href={CONTACT.tel} className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 font-black text-slate-950">
              <Phone className="h-5 w-5" aria-hidden="true" /> Call {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
