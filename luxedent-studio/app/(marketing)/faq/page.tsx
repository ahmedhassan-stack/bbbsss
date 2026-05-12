import { generateMetadataObject } from '@/lib/metadata'
import SectionWrapper from '@/components/shared/SectionWrapper'
import FAQAccordion from '@/components/sections/FAQAccordion'
import { faqStructuredData } from '@/lib/structured-data'

export const metadata = generateMetadataObject({
  title: 'Frequently Asked Questions — LuxeDent Studio',
  description: 'Answers to common questions about our dental services, booking, and insurance.',
  path: '/faq',
})

const faqs = [
  { q: 'Do you accept dental insurance?', a: 'Yes, we work with most major PPO plans and offer flexible payment options.' },
  { q: 'How can I book an appointment?', a: 'You can book directly through our website or call us at (555) 123‑4567.' },
  { q: 'What cosmetic treatments do you offer?', a: 'We provide veneers, teeth whitening, Invisalign, and full smile makeovers.' },
  { q: 'How long does a typical appointment take?', a: 'Routine cleanings take about 60 minutes. Cosmetic consultations are 30–45 minutes.' },
  { q: 'Do you offer financing?', a: 'Yes, we offer 0% interest financing through CareCredit for qualified patients.' },
  { q: 'What should I bring to my first visit?', a: 'Your ID, insurance card, and any previous dental X-rays if available.' },
]

export default function FAQPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData(faqs)) }} />
      <SectionWrapper className="pt-24 md:pt-32">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-primary text-center mb-4">FAQ</h1>
        <p className="text-brand-muted text-center max-w-xl mx-auto mb-12">Everything you need to know before your visit.</p>
        <FAQAccordion faqs={faqs} />
      </SectionWrapper>
    </>
  )
}
