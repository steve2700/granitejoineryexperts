import { Phone } from "lucide-react"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { CONTACT, SITE_URL, whatsappLink } from "@/lib/contact"
import { CUTOUT_PRICES, PRICES_UPDATED, PRICES_UPDATED_ISO, rand } from "@/lib/prices"

const faqs = [
  {
    q: "My new oven does not fit the cutout in my granite or quartz. Can you make it bigger?",
    a: `Yes. We measure your new oven or hob, extend the cutout in the stone and finish the edge so it sits properly. Often only about 10 mm has to come out, depending on the oven or stove. Prices run from ${rand(CUTOUT_PRICES.from)} to ${rand(CUTOUT_PRICES.to)}, depending on how many cutouts there are.`,
  },
  {
    q: "Can you do the fitting too? What if I do not have an electrician?",
    a: "Yes, we do the cutting and the fitting. If you do not have an electrician, we can come with one.",
  },
  {
    q: "How do I get an exact price?",
    a: `Send a photo of the cutout and the model number or measurements of the new oven or hob on WhatsApp (${CONTACT.phoneDisplay}). We reply with your price.`,
  },
]

export function CutoutPrices() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Oven and hob cutout resizing in granite and quartz",
        serviceType: "Countertop cutting",
        areaServed: "Gauteng",
        provider: { "@type": "LocalBusiness", name: "Granite Carpentry", url: SITE_URL, telephone: "+27676014490" },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "ZAR",
          lowPrice: String(CUTOUT_PRICES.from),
          highPrice: String(CUTOUT_PRICES.to),
          description: "Price depends on the number of cutouts.",
        },
      },
      {
        "@type": "FAQPage",
        dateModified: PRICES_UPDATED_ISO,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  }

  return (
    <section id="prices" className="scroll-mt-24 bg-white py-14 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-amber-700">Clear prices</p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">New oven not fitting your granite?</h2>
          <p className="mt-3 text-lg text-slate-600">
            We make the cutout bigger so your new oven or hob fits. Prices updated {PRICES_UPDATED}.
          </p>

          <div className="mt-8 rounded-2xl border-2 border-slate-900 p-6">
            <p className="font-semibold text-slate-600">Oven or hob cutout resized, and fitted</p>
            <p className="mt-1 text-4xl font-black text-slate-900">
              {rand(CUTOUT_PRICES.from)} <span className="text-2xl font-bold text-slate-500">to</span> {rand(CUTOUT_PRICES.to)}
            </p>
            <p className="mt-1 text-slate-600">The price depends on how many cutouts there are.</p>
            <ul className="mt-4 space-y-2 text-slate-800">
              <li>Often only about 10 mm needs to come out. It depends on the oven or stove.</li>
              <li>We do the cutting and the fitting.</li>
              <li>No electrician? We can come with one.</li>
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink("Hi Granite Carpentry, my new oven does not fit the cutout in my granite. I will send a photo of the cutout and the oven model.")}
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

          <h3 className="mb-3 mt-10 text-xl font-bold text-slate-900">Common questions</h3>
          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200">
            {faqs.map((f) => (
              <details key={f.q} className="group p-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                  {f.q}
                  <span className="text-2xl leading-none text-amber-600 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-2 text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
