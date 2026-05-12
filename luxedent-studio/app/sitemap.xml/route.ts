export async function GET() {
  const baseUrl = 'https://luxedent.studio'
  const today = new Date().toISOString().split('T')[0]

  const urls = [
    { loc: baseUrl,                       lastmod: today, priority: 1   },
    { loc: `${baseUrl}/about`,            lastmod: today, priority: 0.8 },
    { loc: `${baseUrl}/services`,         lastmod: today, priority: 0.9 },
    { loc: `${baseUrl}/services/cosmetic-dentistry`, lastmod: today, priority: 0.8 },
    { loc: `${baseUrl}/services/restorative-care`,   lastmod: today, priority: 0.8 },
    { loc: `${baseUrl}/services/preventive-care`,    lastmod: today, priority: 0.8 },
    { loc: `${baseUrl}/services/invisalign`,         lastmod: today, priority: 0.8 },
    { loc: `${baseUrl}/booking`,          lastmod: today, priority: 0.9 },
    { loc: `${baseUrl}/contact`,          lastmod: today, priority: 0.7 },
    { loc: `${baseUrl}/faq`,              lastmod: today, priority: 0.6 },
    { loc: `${baseUrl}/gallery`,          lastmod: today, priority: 0.5 },
    { loc: `${baseUrl}/testimonials`,     lastmod: today, priority: 0.5 },
    { loc: `${baseUrl}/privacy`,          lastmod: today, priority: 0.3 },
    { loc: `${baseUrl}/terms`,            lastmod: today, priority: 0.3 },
  ]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`

  return new Response(sitemap, { headers: { 'Content-Type': 'application/xml' } })
}
