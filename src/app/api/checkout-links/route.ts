import { NextResponse } from 'next/server'
import { fetchCheckoutLinks } from '@/lib/linkmanager'

// Revalidate cached response every 60 seconds, matching the Linkmanager API semantics
export const revalidate = 60

export async function GET() {
  const links = await fetchCheckoutLinks()
  return NextResponse.json(links)
}
