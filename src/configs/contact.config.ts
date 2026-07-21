export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '447700000000'

export const TELEGRAM_USERNAME =
  process.env.NEXT_PUBLIC_TELEGRAM_USERNAME ?? 'smartwhipuk'

export const WHATSAPP_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_URL ?? `https://wa.me/${WHATSAPP_NUMBER}`

export const TELEGRAM_URL =
  process.env.NEXT_PUBLIC_TELEGRAM_URL ?? `https://t.me/${TELEGRAM_USERNAME}`

export function buildWhatsAppOrderUrl(location: string) {
  const msg = encodeURIComponent(
    `hello, I'm interested in purchasing are you currently active? I'm in ${location}`
  )
  const base = WHATSAPP_URL.split('?')[0]
  return `${base}?text=${msg}`
}

export function buildTelegramOrderUrl(location: string) {
  const msg = encodeURIComponent(
    `hello, I'm interested in purchasing are you currently active? I'm in ${location}`
  )
  const base = TELEGRAM_URL.split('?')[0]
  return `${base}?text=${msg}`
}
