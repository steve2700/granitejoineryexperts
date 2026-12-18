"use client"

import { useEffect, useState } from "react"
import { Phone } from "lucide-react"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { CONTACT, DEFAULT_WHATSAPP_TEXT, whatsappLink } from "@/lib/contact"

// Phones only. One slim bar with Call and WhatsApp, shown once the top of the page is scrolled past.
export function StickyContactBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <div aria-hidden="true" className="h-[calc(4rem+env(safe-area-inset-bottom,0px))] bg-slate-950 md:hidden" />
      <div
        className={`fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 motion-reduce:transition-none md:hidden ${
          show ? "translate-y-0" : "invisible translate-y-full"
        }`}
      >
        <div className="flex gap-2 bg-slate-950/95 p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] backdrop-blur">
          <a
            href={CONTACT.tel}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-amber-500 font-black text-slate-950"
          >
            <Phone className="h-5 w-5" aria-hidden="true" /> Call now
          </a>
          <a
            href={whatsappLink(DEFAULT_WHATSAPP_TEXT)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] font-black text-slate-950"
          >
            <WhatsAppIcon className="h-5 w-5" /> WhatsApp now
          </a>
        </div>
      </div>
    </>
  )
}
