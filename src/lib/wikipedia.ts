export interface WikiSummary {
  title: string
  extract: string
  fullContent?: string
  thumbnail?: {
    source: string
    width: number
    height: number
  }
}

export async function getWikiSummary(
  town: string
): Promise<WikiSummary | null> {
  try {
    const query = encodeURIComponent(town)
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${query}`
    const res = await fetch(url, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) return null
    const data = await res.json()
    if (data.type === 'disambiguation' || !data.extract) return null

    let fullContent: string | undefined

    try {
      const sectionsUrl = `https://en.wikipedia.org/api/rest_v1/page/mobile-sections/${query}`
      const sRes = await fetch(sectionsUrl, {
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(15000),
      })
      if (sRes.ok) {
        const sData = await sRes.json()
        const paragraphs: string[] = []

        if (sData.lead?.sections?.[0]?.text) {
          const raw: string = sData.lead.sections[0].text
          const stripped = raw
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s{2,}/g, ' ')
            .trim()
          if (stripped.length > 50) paragraphs.push(stripped)
        }

        if (Array.isArray(sData.remaining?.sections)) {
          const wantedHeadings = [
            'geography',
            'history',
            'demographics',
            'economy',
            'transport',
            'education',
            'culture',
            'sport',
            'politics',
            'governance',
          ]
          for (const sec of sData.remaining.sections.slice(0, 10)) {
            const heading: string = (sec.line || '').toLowerCase()
            if (wantedHeadings.some((h) => heading.includes(h))) {
              const raw: string = sec.text || ''
              const stripped = raw
                .replace(/<[^>]+>/g, ' ')
                .replace(/\s{2,}/g, ' ')
                .trim()
              if (stripped.length > 80) {
                paragraphs.push(`**${sec.line}:** ${stripped.slice(0, 800)}`)
              }
            }
          }
        }

        if (paragraphs.length > 0) {
          fullContent = paragraphs.join('\n\n')
        }
      }
    } catch {}

    return {
      title: data.title,
      extract: data.extract,
      fullContent,
      thumbnail: data.thumbnail,
    }
  } catch {
    return null
  }
}
