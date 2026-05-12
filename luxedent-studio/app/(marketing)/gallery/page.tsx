import SectionWrapper from '@/components/shared/SectionWrapper'
import { generateMetadataObject } from '@/lib/metadata'

export const metadata = generateMetadataObject({
  title: 'Smile Gallery — LuxeDent Studio',
  description: 'Browse our gallery of smile transformations and dental work.',
  path: '/gallery',
})

export default function GalleryPage() {
  return (
    <SectionWrapper className="pt-24 md:pt-32">
      <h1 className="text-4xl font-display font-bold text-brand-primary text-center mb-4">Smile Gallery</h1>
      <p className="text-brand-muted text-center mb-12">Real transformations from our patients.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="aspect-square bg-gradient-to-br from-brand-softTeal to-brand-softCyan rounded-2xl flex items-center justify-center">
            <span className="text-brand-muted text-sm">Photo {i + 1}</span>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
