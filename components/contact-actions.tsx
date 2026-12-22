import { Mail, Phone } from "lucide-react"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { CONTACT, DEFAULT_WHATSAPP_TEXT, EMAIL_LINK, whatsappLink } from "@/lib/contact"

// Three clear ways to reach us. Each button says what it does.
export function ContactActions({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const big =
    "flex min-h-16 items-center gap-3 rounded-2xl px-5 py-3 shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
  const email =
    tone === "dark"
      ? "border-white/40 text-white hover:bg-white/10"
      : "border-slate-300 text-slate-900 hover:bg-slate-100"

  return (
    <div className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      <a href={CONTACT.tel} className={`${big} bg-amber-500 text-slate-950 hover:bg-amber-400`}>
        <Phone className="h-7 w-7 shrink-0" aria-hidden="true" />
        <span className="leading-tight">
          <span className="block text-lg font-black">Call now</span>
          <span className="block text-sm">Speak to us: {CONTACT.phoneDisplay}</span>
        </span>
      </a>
      <a
        href={whatsappLink(DEFAULT_WHATSAPP_TEXT)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${big} bg-[#25D366] text-slate-950 hover:bg-[#3ae07a]`}
      >
        <WhatsAppIcon className="h-7 w-7 shrink-0" />
        <span className="leading-tight">
          <span className="block text-lg font-black">WhatsApp now</span>
          <span className="block text-sm">Send photos, get a quote</span>
        </span>
      </a>
      <a
        href={EMAIL_LINK}
        className={`flex min-h-14 items-center justify-center gap-3 rounded-2xl border-2 px-5 py-3 transition-colors focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:col-span-2 ${email}`}
      >
        <Mail className="h-6 w-6 shrink-0" aria-hidden="true" />
        <span className="leading-tight">
          <span className="font-bold">Email us</span>
          <span className="ml-2 text-sm opacity-90">{CONTACT.email}</span>
        </span>
      </a>
    </div>
  )
}
