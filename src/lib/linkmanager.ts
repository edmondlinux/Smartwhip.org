/**
 * Server-only helper — fetches checkout links from the Linkmanager public API.
 *
 * Env vars:
 *   LINKMANAGER_BASE_URL  — e.g. https://linkmanager-three.vercel.app  (no trailing slash)
 *   LINKMANAGER_SLUG      — the website slug registered in Linkmanager
 *
 * API response shape:
 *   { website: string, whatsapp: string | null, telegram: string | null }
 *
 * Falls back to the existing contact config values when the API is
 * unreachable, returns a non-2xx status, or the env vars are not set.
 */

import { WHATSAPP_URL, TELEGRAM_URL } from '@/configs/contact.config'

const LINKMANAGER_BASE_URL = process.env.LINKMANAGER_BASE_URL ?? ''
const LINKMANAGER_SLUG = process.env.LINKMANAGER_SLUG ?? ''

interface LinkmanagerResponse {
  website: string
  whatsapp: string | null
  telegram: string | null
}

export interface CheckoutLinks {
  whatsappUrl: string
  telegramUrl: string
}

export async function fetchCheckoutLinks(): Promise<CheckoutLinks> {
  const fallback: CheckoutLinks = {
    whatsappUrl: WHATSAPP_URL,
    telegramUrl: TELEGRAM_URL,
  }

  if (!LINKMANAGER_BASE_URL || !LINKMANAGER_SLUG) {
    return fallback
  }

  try {
    const res = await fetch(
      `${LINKMANAGER_BASE_URL}/api/public/websites/${LINKMANAGER_SLUG}/links`,
      // Without a timeout a hung Linkmanager stalls the whole page render --
      // the config fallback is always available, so never wait long for it.
      { next: { revalidate: 60 }, signal: AbortSignal.timeout(2500) }
    )

    if (!res.ok) return fallback

    const data: LinkmanagerResponse = await res.json()

    return {
      whatsappUrl: data.whatsapp ?? fallback.whatsappUrl,
      telegramUrl: data.telegram ?? fallback.telegramUrl,
    }
  } catch {
    return fallback
  }
}
