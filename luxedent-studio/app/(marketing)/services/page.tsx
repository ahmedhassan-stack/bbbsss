import SectionWrapper from '@/components/shared/SectionWrapper'
import { generateMetadataObject } from '@/lib/metadata'
import Link from 'next/link'
import { Sparkles, Stethoscope, Smile, AlignCenter, ArrowRight } from 'lucide-react'

export const metadata = generateMetadataObject({
  title: 'Our Services — LuxeDent Studio',
  description: 'Explore our full range of cosmetic and restorative dental services.',
  path: '/services',
})

const services = [
  { title: 'Cosmetic Dentistry', slug: 'cosmetic-dentistry', icon: Sparkles, desc: 'Veneers, whitening, and full smile makeovers.' },
  { title: 'Restorative Care', slug: 'restorative-care', icon: Stethoscope, desc: 'Implants, crowns, and bridges for full function.' },
  { title: 'Preventive Care', slug: 'preventive-care', icon: Smile, desc: 'Routine cleanings, exams, and oral health.' },
  { title: 'Invisalign', slug: 'invisalign', icon: AlignCenter, desc: 'Clear aligners for a straighter smile.' },
]

export default function ServicesPage() {
  return (
    <SectionWrapper className="pt-24 md:pt-32">
      <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-primary text-center mb-4">Our Services</h1>
      <p className="text-brand-muted text-center mb-12 max-w-2xl mx-auto">Every treatment performed with precision and artistry.</p>
      <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {services.map(s => (
          <Link key={s.slug} href={`/services/${s.slug}`}
            className="group bg-white rounded-2xl shadow-soft p-6 hover:shadow-elegant transition-all hover:-translate-y-1">
            <div className="w-12 h-12 bg-brand-softTeal rounded-full flex items-center justify-center mb-4">
              <s.icon className="w-6 h-6 text-brand-primary" />
            </div>
            <h3 className="font-display font-semibold text-lg text-brand-primary mb-2">{s.title}</h3>
            <p className="text-brand-muted text-sm mb-4">{s.desc}</p>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-accent group-hover:gap-2 transition-all">
              Learn more <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        ))}
      </div>
    </SectionWrapper>
  )
}
