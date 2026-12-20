const fs = require('fs')
const path = require('path')

const BASE_URL = 'https://smartwhip.org'
const PUBLIC_DIR = path.join(__dirname, '..', 'public')
const TODAY = new Date().toISOString().split('T')[0]

const COUNTRIES = {
  england: { label: 'England', file: 'england.json' },
  scotland: { label: 'Scotland', file: 'scotland.json' },
  wales: { label: 'Wales', file: 'wales.json' },
  'northern-ireland': { label: 'Northern Ireland', file: 'northern-ireland.json' },
}

function loadTowns(file) {
  const filePath = path.join(__dirname, '..', 'src', 'content', 'towns', file)
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'))
}

// Blog slugs are declared in a TypeScript module, so read them out rather than
// maintaining a second copy here that can drift.
function loadBlogSlugs() {
  const filePath = path.join(__dirname, '..', 'src', 'app', 'blog', 'posts-data.ts')
  const src = fs.readFileSync(filePath, 'utf-8')
  return [...src.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])
}

function urlset(urls) {
  const urlTags = urls
    .map(({ loc, priority, changefreq }) =>
      [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${TODAY}</lastmod>`,
        `    <changefreq>${changefreq ?? 'weekly'}</changefreq>`,
        `    <priority>${priority ?? '0.8'}</priority>`,
        '  </url>',
      ].join('\n')
    )
    .join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlTags,
    '</urlset>',
  ].join('\n')
}

function sitemapIndex(sitemaps) {
  const tags = sitemaps
    .map(({ loc }) =>
      [
        '  <sitemap>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${TODAY}</lastmod>`,
        '  </sitemap>',
      ].join('\n')
    )
    .join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    tags,
    '</sitemapindex>',
  ].join('\n')
}

const generatedFiles = []

// Root sitemap — static pages
const rootUrls = [
  { loc: `${BASE_URL}/`, priority: '1.0', changefreq: 'daily' },
  { loc: `${BASE_URL}/order`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${BASE_URL}/contact`, priority: '0.8', changefreq: 'monthly' },
  { loc: `${BASE_URL}/about`, priority: '0.7', changefreq: 'monthly' },
  { loc: `${BASE_URL}/blog`, priority: '0.7', changefreq: 'weekly' },
]

// Blog posts -- previously absent from the sitemap entirely.
for (const slug of loadBlogSlugs()) {
  rootUrls.push({
    loc: `${BASE_URL}/blog/${slug}`,
    priority: '0.7',
    changefreq: 'monthly',
  })
}

const rootXml = urlset(rootUrls)
const rootFile = 'sitemap-root.xml'
fs.writeFileSync(path.join(PUBLIC_DIR, rootFile), rootXml)
generatedFiles.push({ loc: `${BASE_URL}/${rootFile}` })
console.log(`✓ ${rootFile} (${rootUrls.length} URLs)`)

// Per-country sitemaps
for (const [countrySlug, { label, file }] of Object.entries(COUNTRIES)) {
  const towns = loadTowns(file)
  const urls = towns.map(({ slug }) => ({
    loc: `${BASE_URL}/buy/${countrySlug}/${slug}`,
    priority: '0.8',
    changefreq: 'weekly',
  }))

  const xml = urlset(urls)
  const fileName = `sitemap-${countrySlug}.xml`
  fs.writeFileSync(path.join(PUBLIC_DIR, fileName), xml)
  generatedFiles.push({ loc: `${BASE_URL}/${fileName}` })
  console.log(`✓ ${fileName} (${urls.length} URLs — ${label})`)
}

// Sitemap index
const indexXml = sitemapIndex(generatedFiles)
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), indexXml)
console.log(`✓ sitemap.xml (index — ${generatedFiles.length} sitemaps)`)

console.log('\nSitemap generation complete.')
