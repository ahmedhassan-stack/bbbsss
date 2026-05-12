import SectionWrapper from '@/components/shared/SectionWrapper'
import { generateMetadataObject } from '@/lib/metadata'
import { Star } from 'lucide-react'

export const metadata = generateMetadataObject({
  title: 'Patient Testimonials — LuxeDent Studio',
  description: 'Read what our patients say about their experience at LuxeDent Studio.',
  path: '/testimonials',
})

const testimonials = [
  { name: 'Sarah M.', text: 'Absolutely transformed my smile! The team is so professional and caring.', rating: 5 },
  { name: 'James K.', text: 'Best dental experience I\'ve ever had. The facility is stunning and spotless.', rating: 5 },
  { name: 'Priya L.', text: 'My Invisalign treatment was seamless. Results exceeded my expectations!', rating: 5 },
]

export default function TestimonialsPage() {
  return (
    <SectionWrapper className="pt-24 md:pt-32">
      <h1 className="text-4xl font-display font-bold text-brand-primary text-center mb-4">Patient Testimonials</h1>
      <p className="text-brand-muted text-center mb-12">What our patients say about us.</p>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {testimonials.map(t => (
          <div key={t.name} className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex gap-1 mb-3">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-brand-accent text-brand-accent" />
              ))}
            </div>
            <p className="text-brand-text leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
            <p className="font-semibold text-brand-primary text-sm">— {t.name}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
