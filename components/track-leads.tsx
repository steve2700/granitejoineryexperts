"use client"

import { useEffect } from "react"

// Sends Google Analytics an event for every Call, WhatsApp, email and quote tap
export function TrackLeads() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]")
      if (!link || link.hasAttribute("data-no-track")) return
      const href = link.getAttribute("href") ?? ""

      const name = link.hasAttribute("data-quote")
        ? "quote_click"
        : href.startsWith("tel:")
          ? "call_click"
          : href.startsWith("https://wa.me/")
            ? "whatsapp_click"
            : href.startsWith("mailto:")
              ? "email_click"
              : null
      if (!name) return

      const w = window as typeof window & { gtag?: (...args: unknown[]) => void }
      w.gtag?.("event", name, { page_path: window.location.pathname })
    }

    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  return null
}
