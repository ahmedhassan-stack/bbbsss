import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { RootLayoutClient } from '@/components/shared/RootLayoutClient'
import { generateMetadataObject } from '@/lib/metadata'
import { dentalClinicSchema } from '@/lib/structured-data'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })

export const metadata: Metadata = generateMetadataObject({
  title: 'LuxeDent Studio — Premium Dental Care',
  description: 'Experience world-class dental care in a calm, elegant environment. Expert cosmetic & restorative dentistry.',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col">
        <RootLayoutClient>{children}</RootLayoutClient>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dentalClinicSchema()) }}
        />
      </body>
    </html>
  )
}
