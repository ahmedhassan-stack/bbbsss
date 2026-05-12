import Hero from '@/components/sections/Hero'
import TrustIndicators from '@/components/sections/TrustIndicators'
import ServicesPreview from '@/components/sections/ServicesPreview'
import SectionWrapper from '@/components/shared/SectionWrapper'
import BeforeAfter from '@/components/shared/BeforeAfter'
import FAQAccordion from '@/components/sections/FAQAccordion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const faqs = [
  { q: 'Do you accept dental insurance?', a: 'Yes, we work with most major PPO plans and offer flexible payment options.' },
  { q: 'How can I book an appointment?', a: 'You can book directly through our website or call us at (555) 123‑4567.' },
  { q: 'What cosmetic treatments do you offer?', a: 'We provide veneers, teeth whitening, Invisalign, and full smile makeovers.' },
]

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustIndicators />
      <ServicesPreview />
      <SectionWrapper className="bg-white">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-primary text-center mb-12">
          Real Transformations
        </h2>
        <BeforeAfter
          beforeSrc="/images/before-smile.jpg"
          afterSrc="/images/after-smile.jpg"
          beforeAlt="Before treatment"
          afterAlt="After treatment"
        />
      </SectionWrapper>
      <SectionWrapper>
        <h2 className="text-3xl font-display font-bold text-brand-primary text-center mb-12">
          Frequently Asked Questions
        </h2>
        <FAQAccordion faqs={faqs} />
      </SectionWrapper>
      <SectionWrapper className="bg-brand-primary text-white text-center rounded-3xl mx-4">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Ready to Love Your Smile?</h2>
        <p className="text-slate-300 mb-8 max-w-xl mx-auto">Schedule your consultation today and experience the LuxeDent difference.</p>
        <Button size="lg" className="bg-brand-accent text-brand-primary hover:bg-brand-accent/90" asChild>
          <Link href="/booking">Book Now</Link>
        </Button>
      </SectionWrapper>
    </>
  )
}
