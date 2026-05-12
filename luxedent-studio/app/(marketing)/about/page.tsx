import SectionWrapper from '@/components/shared/SectionWrapper'
import { generateMetadataObject } from '@/lib/metadata'

export const metadata = generateMetadataObject({
  title: 'About Us — LuxeDent Studio',
  description: 'Learn about our award-winning dental team and our mission to provide exceptional care.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <SectionWrapper className="pt-24 md:pt-32">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-primary mb-6">About Our Clinic</h1>
        <p className="text-brand-muted text-lg leading-relaxed mb-8">
          LuxeDent Studio was founded with a simple mission: to blend world‑class dentistry with a spa‑like experience.
          Our team of award‑winning cosmetic dentists uses the latest technology to craft smiles that radiate confidence.
        </p>
        <div className="grid sm:grid-cols-3 gap-6 mt-12 text-left">
          {[
            { title: 'Our Mission', body: 'To deliver exceptional dental care in a calm, welcoming environment where every patient feels valued.' },
            { title: 'Our Team', body: 'A collective of award-winning cosmetic and restorative dentists with 25+ years of combined experience.' },
            { title: 'Our Promise', body: 'Transparent pricing, gentle treatment, and results that exceed your expectations — every single time.' },
          ].map(item => (
            <div key={item.title} className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="font-display font-semibold text-brand-primary mb-2">{item.title}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
