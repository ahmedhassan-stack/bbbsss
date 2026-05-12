import { Metadata } from 'next'

export function generateMetadataObject({ title, description, path = '' }: {
  title: string; description: string; path?: string
}): Metadata {
  const baseUrl = 'https://luxedent.studio'
  return {
    title,
    description,
    metadataBase: new URL(baseUrl),
    alternates: { canonical: `${baseUrl}${path}` },
    openGraph: {
      title, description,
      url: `${baseUrl}${path}`,
      siteName: 'LuxeDent Studio',
      images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
      locale: 'en_US',
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.jpg'] },
  }
}
