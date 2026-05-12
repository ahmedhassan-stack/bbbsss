import SectionWrapper from '@/components/shared/SectionWrapper'
import { generateMetadataObject } from '@/lib/metadata'

export const metadata = generateMetadataObject({
  title: 'Privacy Policy — LuxeDent Studio',
  description: 'Our privacy policy explains how we collect, use, and protect your personal information.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <SectionWrapper className="pt-24 md:pt-32">
      <div className="max-w-3xl mx-auto prose prose-slate">
        <h1 className="text-4xl font-display font-bold text-brand-primary mb-8">Privacy Policy</h1>
        <p className="text-brand-muted mb-6">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        {[
          { title: 'Information We Collect', body: 'We collect information you provide when booking appointments, including your name, phone number, email address, and dental service preferences. We do not sell your personal information to third parties.' },
          { title: 'How We Use Your Information', body: 'Your information is used solely to confirm appointments, send reminders, and improve our services. We may contact you regarding your appointment or follow-up care.' },
          { title: 'Data Security', body: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.' },
          { title: 'Contact Us', body: 'If you have questions about this Privacy Policy, please contact us at hello@luxedent.studio or call +1 (555) 123-4567.' },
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
