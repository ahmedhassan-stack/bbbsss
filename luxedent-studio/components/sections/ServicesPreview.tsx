'use client'
import SectionWrapper from '@/components/shared/SectionWrapper'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Smile, Stethoscope, Sparkles, AlignCenter } from 'lucide-react'
import Link from 'next/link'

const services = [
  { title: 'Cosmetic Dentistry', description: 'Transform your smile with veneers, whitening & more.', icon: Sparkles, slug: 'cosmetic-dentistry' },
  { title: 'Restorative Care', description: 'Dental implants, crowns, and bridges for full function.', icon: Stethoscope, slug: 'restorative-care' },
  { title: 'Preventive Care', description: 'Routine cleanings, exams, and oral health maintenance.', icon: Smile, slug: 'preventive-care' },
  { title: 'Invisalign', description: 'Clear aligners designed for comfort and elegance.', icon: AlignCenter, slug: 'invisalign' },
]

export default function ServicesPreview() {
  return (
    <SectionWrapper className="bg-brand-background">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-primary">Our Signature Services</h2>
        <p className="text-brand-muted mt-3 max-w-2xl mx-auto">Every treatment is performed with precision and artistry.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, idx) => (
          <motion.div key={service.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: idx * 0.15 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-white rounded-2xl shadow-soft p-6 flex flex-col items-center text-center hover:shadow-elegant transition-shadow duration-300">
            <div className="w-14 h-14 bg-brand-softTeal rounded-full flex items-center justify-center mb-4">
              <service.icon className="w-7 h-7 text-brand-primary" />
            </div>
            <h3 className="font-display font-semibold text-lg text-brand-primary mb-2">{service.title}</h3>
            <p className="text-brand-muted text-sm mb-5">{service.description}</p>
            <Button variant="link" className="mt-auto text-brand-primary font-medium" asChild>
              <Link href={`/services/${service.slug}`}>Learn more</Link>
            </Button>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
