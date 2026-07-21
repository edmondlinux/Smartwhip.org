export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '447700000000'

export const TELEGRAM_USERNAME =
  process.env.NEXT_PUBLIC_TELEGRAM_USERNAME ?? 'smartwhipuk'

export const WHATSAPP_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_URL ?? `https://wa.me/${WHATSAPP_NUMBER}`

export const TELEGRAM_URL =
  process.env.NEXT_PUBLIC_TELEGRAM_URL ?? `https://t.me/${TELEGRAM_USERNAME}`

/** Build a WhatsApp order link using the provided base URL (base of wa.me/…) */
export function buildWhatsAppOrderUrl(location: string, baseUrl?: string): string {
  const base = (baseUrl ?? WHATSAPP_URL).split('?')[0]
  const msg = encodeURIComponent(
    `hello, I'm interested in purchasing are you currently active? I'm in ${location}`
  )
  return `${base}?text=${msg}`
}

/** Build a Telegram order link using the provided base URL (base of t.me/…) */
export function buildTelegramOrderUrl(location: string, baseUrl?: string): string {
  const base = (baseUrl ?? TELEGRAM_URL).split('?')[0]
  const msg = encodeURIComponent(
    `hello, I'm interested in purchasing are you currently active? I'm in ${location}`
  )
  return `${base}?text=${msg}`
}
