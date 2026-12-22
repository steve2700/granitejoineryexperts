import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Camera, MessageSquare, MousePointerClick } from "lucide-react"
import { ContactActions } from "@/components/contact-actions"
import { PortfolioGallery } from "@/components/portfolio-gallery"
import { SITE_URL } from "@/lib/contact"
import { imgSrc, largestSrc, portfolio } from "@/lib/portfolio"

const title = "Our Work | Kitchens, Doors & Built-In Cupboards"
const description =
  "Kitchens, built-in cupboards and doors we have installed across Johannesburg and Gauteng. Tap a photo you like and send us your job card on WhatsApp."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/portfolio` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/portfolio`,
    type: "website",
    images: [{ url: `${SITE_URL}${largestSrc(portfolio[0])}`, alt: portfolio[0].alt }],
  },
  twitter: { card: "summary_large_image", title, description },
}

const steps = [
  { icon: MousePointerClick, title: "Tap a photo you like", text: "Open it to see it larger." },
  { icon: MessageSquare, title: "Answer a few quick questions", text: "One at a time, mostly tapping. It takes about a minute." },
  { icon: Camera, title: "Send it on WhatsApp", text: "Your job card, and the photo you picked, reach us. We reply with a quote." },
]

const places = [
  { href: "/carpenter-bryanston", label: "Bryanston" },
  { href: "/areas/sandton", label: "Sandton" },
  { href: "/areas/pretoria", label: "Pretoria" },
  { href: "/areas/centurion", label: "Centurion" },
  { href: "/areas/randburg", label: "Randburg" },
  { href: "/areas/roodepoort", label: "Roodepoort" },
  { href: "/areas/fourways", label: "Fourways" },
]

const links = [
  { href: "/kitchen-renovations", label: "Kitchen renovations" },
  { href: "/kitchen-renovation-cost-johannesburg", label: "Kitchen renovation cost" },
  { href: "/built-in-cupboards", label: "Built-in cupboards" },
  { href: "/door-installation", label: "Door installation" },
  { href: "/granite-countertops-prices-johannesburg", label: "Granite countertop prices" },
]

export default function PortfolioPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    url: `${SITE_URL}/portfolio`,
    description,
    isPartOf: { "@type": "WebSite", name: "Granite Carpentry", url: SITE_URL },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: portfolio.length,
      itemListElement: portfolio.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "ImageObject",
          name: p.title,
          description: p.alt,
          contentUrl: `${SITE_URL}${largestSrc(p)}`,
          thumbnailUrl: `${SITE_URL}${imgSrc(p, 480)}`,
          width: p.width,
          height: p.height,
          ...(p.suburb ? { contentLocation: { "@type": "Place", name: `${p.suburb}, Gauteng` } } : {}),
          creator: { "@type": "Organization", name: "Granite Carpentry" },
          copyrightHolder: { "@type": "Organization", name: "Granite Carpentry" },
        },
      })),
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-4 py-12 sm:py-16">
          <p className="mb-3 text-sm font-bold uppercase tracking-wide text-amber-400">Our work</p>
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Kitchens, Doors & Built-In Cupboards <span className="text-amber-400">in Johannesburg</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Real jobs by our team across Gauteng. See one you like? Tap it, answer a few quick questions and send us your
            job card on WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-10 sm:py-14">
        <div className="container mx-auto px-4">
          <PortfolioGallery />
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-2xl font-bold text-slate-900 sm:text-3xl">How to get something like this</h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-slate-950">
                  <s.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="text-sm font-bold text-amber-700">Step {i + 1}</p>
                <h3 className="mt-1 text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mt-1 text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 rounded-2xl bg-slate-900 p-6 text-white">
            <h3 className="text-xl font-bold">Recent projects across Gauteng</h3>
            <p className="mt-1 text-slate-300">We have recently worked in Bryanston, Sandton, Pretoria, Centurion, Randburg, Roodepoort and Fourways.</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {places.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 text-sm font-semibold hover:bg-white/20">
                    Carpenter in {p.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Related pages" className="mt-10">
            <p className="mb-3 font-semibold text-slate-900">Looking for something specific?</p>
            <ul className="flex flex-wrap gap-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-slate-300 px-4 text-sm font-semibold text-slate-800 hover:border-amber-500">
                    {l.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="bg-slate-900 py-12 text-white sm:py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-2 text-2xl font-bold sm:text-3xl">Ready to start your project?</h2>
          <p className="mb-6 text-slate-300">Choose the way that suits you. Free quotes, and photos are welcome.</p>
          <ContactActions tone="dark" />
        </div>
      </section>
    </>
  )
}
