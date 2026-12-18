// One place for Granite Carpentry contact details
export const SITE_URL = "https://granitecarpentry.co.za"

export const CONTACT = {
  phoneDisplay: "067 601 4490",
  tel: "tel:+27676014490",
  whatsappNumber: "27676014490",
  email: "info@granitecarpentry.co.za",
} as const

export function whatsappLink(text: string) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export const DEFAULT_WHATSAPP_TEXT = "Hi Granite Carpentry, I'd like a quote please."
export const EMAIL_LINK = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Quote request")}`
