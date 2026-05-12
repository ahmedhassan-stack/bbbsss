import SectionWrapper from '@/components/shared/SectionWrapper'
import { generateMetadataObject } from '@/lib/metadata'

export const metadata = generateMetadataObject({
  title: 'Terms of Service — LuxeDent Studio',
  description: 'Read our terms of service for using the LuxeDent Studio website and services.',
  path: '/terms',
})

export default function TermsPage() {
  return (
    <SectionWrapper className="pt-24 md:pt-32">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-display font-bold text-brand-primary mb-8">Terms of Service</h1>
        <p className="text-brand-muted mb-6">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        {[
          { title: 'Acceptance of Terms', body: 'By accessing and using this website, you accept and agree to be bound by the terms and provisions of this agreement.' },
          { title: 'Appointment Booking', body: 'Booking through our website is a request, not a confirmed appointment. We will contact you to confirm availability within 24 hours.' },
          { title: 'Cancellation Policy', body: 'We request at least 24 hours notice for cancellations. Repeated no-shows may result in a cancellation fee.' },
          { title: 'Disclaimer', body: 'The information on this website is for general informational purposes only and does not constitute professional medical advice.' },
        ].map(section => (
          <div key={section.title} className="mb-8">
            <h2 className="text-xl font-display font-semibold text-brand-primary mb-3">{section.title}</h2>
            <p className="text-brand-muted leading-relaxed">{section.body}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
