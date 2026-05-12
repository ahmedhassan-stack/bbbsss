import { notFound } from 'next/navigation'
import SectionWrapper from '@/components/shared/SectionWrapper'
import { generateMetadataObject } from '@/lib/metadata'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import type { Metadata } from 'next'

const servicesContent: Record<string, { title: string; description: string; details: string[] }> = {
  'cosmetic-dentistry': {
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with our premium cosmetic treatments, crafted to enhance your natural beauty.',
    details: ['Porcelain Veneers', 'Teeth Whitening', 'Smile Makeovers', 'Bonding & Contouring'],
  },
  'restorative-care': {
    title: 'Restorative Care',
    description: 'Restore full function and aesthetics with our advanced restorative treatments.',
    details: ['Dental Implants', 'Porcelain Crowns', 'Bridges', 'Full Mouth Reconstruction'],
  },
  'preventive-care': {
    title: 'Preventive Care',
    description: 'Protect your oral health with regular maintenance and early intervention.',
    details: ['Professional Cleanings', 'Comprehensive Exams', 'Digital X-Rays', 'Sealants & Fluoride'],
  },
  'invisalign': {
    title: 'Invisalign',
    description: 'Straighten your teeth discreetly with custom clear aligners.',
    details: ['Custom Aligner Trays', 'Progress Monitoring', 'Retainer Included', 'Average 12–18 Month Treatment'],
  },
}

export async function generateStaticParams() {
  return Object.keys(servicesContent).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = servicesContent[slug]
  if (!service) return {}
  return generateMetadataObject({ title: `${service.title} — LuxeDent Studio`, description: service.description, path: `/services/${slug}` })
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = servicesContent[slug]
  if (!service) notFound()

  return (
    <SectionWrapper className="pt-24 md:pt-32">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-primary mb-4">{service.title}</h1>
        <p className="text-brand-muted text-lg mb-8">{service.description}</p>
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
          <h2 className="font-display font-semibold text-brand-primary mb-4">What&apos;s Included</h2>
          <ul className="space-y-2">
            {service.details.map(d => (
              <li key={d} className="flex items-center gap-2 text-brand-text">
                <span className="w-2 h-2 rounded-full bg-brand-accent inline-block shrink-0" />{d}
              </li>
            ))}
          </ul>
        </div>
        <Button asChild size="lg"><Link href="/booking">Book This Service</Link></Button>
      </div>
    </SectionWrapper>
  )
}
