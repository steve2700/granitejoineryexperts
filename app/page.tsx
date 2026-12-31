import Link from "next/link"
import { ContactActions } from "@/components/contact-actions"
import { QuoteFlowButton } from "@/components/quote-flow"
import { HeroCarousel } from "@/components/hero-carousel"
import { ServicesGrid } from "@/components/services-grid"
import { Reveal } from "@/components/reveal"
import { LongAnswers } from "@/components/long-answers"
import { homeAnswers } from "@/lib/long-answers"
import { AreasByRegion, FinalCta, HowItWorks, LocalSpecialists, PricesGlance, RecentWork } from "@/components/home-sections"
import { CUTOUT_PRICES, DOOR_PRICES, rand } from "@/lib/prices"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Phone, Star, CheckCircle, Clock, Shield, Award, Users, MapPin, ArrowRight, Quote, Zap } from "lucide-react"

export default function HomePage() {
  const areas = [
    { name: "Johannesburg South", href: "/areas/johannesburg-south" },
    { name: "Sandton", href: "/areas/sandton" },
    { name: "Randburg", href: "/areas/randburg" },
    { name: "Kempton Park", href: "/areas/kempton-park" },
    { name: "Midrand", href: "/areas/midrand" },
    { name: "Fourways", href: "/areas/fourways" },
    { name: "Boksburg", href: "/areas/boksburg" },
    { name: "Centurion", href: "/areas/centurion" },
    { name: "Pretoria", href: "/areas/pretoria" },
    { name: "Alberton", href: "/areas/alberton" },
    { name: "Edenvale", href: "/areas/edenvale" },
    { name: "Roodepoort", href: "/areas/roodepoort" },
    { name: "Benoni", href: "/areas/benoni" },
    { name: "Germiston", href: "/areas/germiston" },
    { name: "Springs", href: "/areas/springs" },
    { name: "Vanderbijlpark", href: "/areas/vanderbijlpark" },
    { name: "Vereeniging", href: "/areas/vereeniging" },
    { name: "Nigel", href: "/areas/nigel" },
    { name: "Heidelberg", href: "/areas/heidelberg" },
    { name: "Carletonville", href: "/areas/carletonville" },
    { name: "Krugersdorp", href: "/areas/krugersdorp" },
    { name: "Westonaria", href: "/areas/westonaria" },
    { name: "Bedfordview", href: "/areas/bedfordview" },
  ]

  const testimonials = [
    {
      name: "Sarah Mitchell",
      location: "Sandton",
      rating: 5,
      text: "Absolutely exceptional work! Our kitchen renovation exceeded all expectations. The Granite Carpentry team was professional, punctual, and delivered exactly what they promised. The granite countertops are stunning and installation was flawless.",
      service: "Kitchen Renovation",
    },
    {
      name: "David Thompson",
      location: "Randburg",
      rating: 5,
      text: "The built-in cupboards transformed our bedroom completely. Quality craftsmanship and attention to detail was outstanding. They maximized our storage space beautifully. Highly recommended for custom carpentry work!",
      service: "Built-in Cupboards",
    },
    {
      name: "Lisa Chen",
      location: "Midrand",
      rating: 5,
      text: "Professional granite installation with perfect finishing. The team was courteous, cleaned up after themselves, and the result is stunning. Our kitchen looks like a showroom now. Worth every penny!",
      service: "Granite Installation",
    },
  ]

  const whyChooseUs = [
    {
      icon: <Award className="h-8 w-8 text-amber-600" />,
      title: "5-Star Rated Service",
      description:
        "Consistently rated 5 stars across Google Reviews with 47+ successful projects completed in 2025-2026",
    },
    {
      icon: <Shield className="h-8 w-8 text-amber-600" />,
      title: "24-Month Warranty",
      description:
        "Industry-leading 24-month warranty on all workmanship and 12-month guarantee on materials and installations",
    },
    {
      icon: <Users className="h-8 w-8 text-amber-600" />,
      title: "Licensed & Insured",
      description:
        "Fully licensed carpentry and plumbing business with comprehensive public liability insurance coverage",
    },
    {
      icon: <Clock className="h-8 w-8 text-amber-600" />,
      title: "On-Time Delivery",
      description: "We complete 98% of projects on schedule with transparent timelines and regular progress updates",
    },
  ]

  const yeboCallout = (
    <div className="rounded-xl border border-amber-500/40 bg-white/10 p-3 backdrop-blur-sm sm:p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-amber-600">
          <Zap className="h-5 w-5 text-white" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-base font-bold text-white sm:text-lg">Instant quotes. No more waiting days.</p>
          <p className="mt-0.5 text-sm leading-snug text-slate-200">
            We use Yebo Invoices to send quotes fast, straight to your WhatsApp or email.
          </p>
          <Link
            href="/for-tradesmen"
            className="mt-2 inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white sm:text-sm"
          >
            <Image src="/yebo-logo.svg" alt="Yebo Invoices logo" width={20} height={20} unoptimized className="h-5 w-5" />
            <span>
              Powered by <strong className="font-semibold text-white">Yebo Invoices</strong> · official partner
            </span>
          </Link>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-10 sm:py-14 lg:py-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {/* Left: message and contact buttons */}
            <div className="space-y-5 lg:space-y-6">
              <div className="space-y-4">
                <Badge className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2">
                  Carpenter, Plumber & Granite Installer, Johannesburg & Gauteng
                </Badge>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  Expert Carpentry, Plumbing &{" "}
                  <span className="text-amber-400 block sm:inline">Granite Installation</span>{" "}
                  <span className="block">Services Johannesburg</span>
                </h1>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  Doors, kitchens, built-in cupboards, granite countertops and emergency plumbing across Gauteng. Tell us
                  what you need and get a free quote.
                </p>
              </div>

              {/* Three clear ways to reach us */}
              <ContactActions tone="dark" />

              {/* Our prices, linked to the full price sections */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-slate-300">Standard door prices and oven cutouts</p>
                <ul className="flex flex-wrap gap-2 text-sm">
                  <li>
                    <Link href="/door-hanging-johannesburg#prices" className="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-white/10 px-4 font-semibold hover:bg-white/20">
                      Interior doors {rand(DOOR_PRICES.interior)}
                    </Link>
                  </li>
                  <li>
                    <Link href="/door-hanging-johannesburg#prices" className="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-white/10 px-4 font-semibold hover:bg-white/20">
                      Exterior doors {rand(DOOR_PRICES.exterior)}
                    </Link>
                  </li>
                  <li>
                    <Link href="/countertop-cutting-service-gauteng#prices" className="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-white/10 px-4 font-semibold hover:bg-white/20">
                      Oven not fitting? Cutouts from {rand(CUTOUT_PRICES.from)}
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm sm:text-base">
                <QuoteFlowButton className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-amber-300 underline-offset-4 hover:underline">
                  Build your quote in a few taps <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </QuoteFlowButton>
                <Link href="/portfolio" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-white underline-offset-4 hover:underline">
                  See our work <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Instant quotes (mobile: here; desktop: under the image) */}
              <div className="lg:hidden">{yeboCallout}</div>

              {/* Rating + proof, then checks in one tidy block */}
              <div className="flex flex-wrap gap-x-4 gap-y-2 items-center text-sm sm:text-base">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400 fill-current" />
                  ))}
                  <span className="ml-2 font-semibold">5.0 Google Rating</span>
                </div>
                <Separator orientation="vertical" className="h-6 bg-slate-600 hidden sm:block" />
                <span className="font-semibold">50+ Projects (2025-2026)</span>
                <Separator orientation="vertical" className="h-6 bg-slate-600 hidden sm:block" />
                <span className="font-semibold">24/7 Emergency Response</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {[
                  "Licensed & Fully Insured",
                  "Free In-Home Consultations",
                  "Instant WhatsApp Quotes",
                  "24-Month Workmanship Warranty",
                ].map((t) => (
                  <div key={t} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-400 flex-shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: image starts at the top and fills the height; Yebo note sits underneath on desktop */}
            <div className="flex flex-col gap-4">
              <HeroCarousel />
              <div className="hidden lg:block">{yeboCallout}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <Badge className="bg-amber-100 text-amber-800 px-4 py-2 mb-4">Our Premium Services</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Complete Home Improvement & Renovation Solutions Across Gauteng
            </h2>
            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
              Doors, kitchens, built-in cupboards, granite and oven cutouts, ceilings, plumbing and more, done by our team
              across Johannesburg, Pretoria and the rest of Gauteng. Tap Get a quote on any service and answer a few quick
              questions.
            </p>
          </div>

          <ServicesGrid />
        </div>
      </section>

      <RecentWork />

      <PricesGlance />

      <HowItWorks />

      <LocalSpecialists />

      {/* Why Choose Us Section */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <Badge className="bg-amber-100 text-amber-800 px-4 py-2 mb-4">Why Choose Granite Carpentry</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Gauteng's Most Trusted Home Service Experts Since 2020
            </h2>
            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
              With 50+ successfully completed projects in 2025-2026 and a flawless 5.0-star Google rating, we're the
              preferred choice for discerning homeowners and businesses across Johannesburg, Sandton, Pretoria, and
              Gauteng for carpentry, plumbing, and professional installations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {whyChooseUs.map((item, index) => (
              <Reveal key={index} className="h-full" delay={index * 90}>
                <Card className="h-full border-0 text-center shadow-md ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none">
                  <CardContent className="pt-8">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">{item.icon}</div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-3">{item.title}</h3>
                    <p className="text-slate-600">{item.description}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Areas Served Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <Badge className="bg-amber-100 text-amber-800 px-4 py-2 mb-4">Service Coverage Areas</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Serving 23+ Areas Across Greater Johannesburg, Pretoria & Gauteng Province
            </h2>
            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
              Professional carpentry, plumbing, granite installation, and door services available throughout Gauteng.
              Same-day quotes and rapid response times for emergency services in all serviced areas.
            </p>
          </div>

          <AreasByRegion areas={areas} />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <Badge className="bg-amber-600 text-white px-4 py-2 mb-4">5-Star Client Reviews</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Real Reviews from Satisfied Clients Across Gauteng</h2>
            <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto">
              Don't just take our word for it - read verified testimonials from homeowners and businesses who've
              experienced our exceptional carpentry, plumbing, and installation services first-hand.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-slate-800 border-slate-700 text-white">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <Quote className="h-8 w-8 text-amber-400 mr-3 flex-shrink-0" />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-amber-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-300 mb-6 leading-relaxed">"{testimonial.text}"</p>
                  <div className="border-t border-slate-700 pt-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-slate-400">{testimonial.location}</p>
                      </div>
                      <Badge variant="outline" className="border-amber-400 text-amber-400">
                        {testimonial.service}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <LongAnswers set={homeAnswers} tone="grey" />

      <FinalCta />
    </div>
  )
}
