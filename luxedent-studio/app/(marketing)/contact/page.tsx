import SectionWrapper from '@/components/shared/SectionWrapper'
import BookingForm from '@/components/forms/BookingForm'
import { generateMetadataObject } from '@/lib/metadata'

export const metadata = generateMetadataObject({
  title: 'Contact Us — LuxeDent Studio',
  description: 'Reach out to our clinic for appointments or inquiries.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <SectionWrapper className="pt-24 md:pt-32">
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <h1 className="text-4xl font-display font-bold text-brand-primary mb-4">Contact Us</h1>
          <p className="text-brand-muted mb-8">We&apos;d love to hear from you. Fill out the form and we&apos;ll respond promptly.</p>
          <BookingForm submitLabel="Send Message" />
        </div>
        <div className="rounded-2xl overflow-hidden shadow-elegant h-96 lg:h-auto min-h-[400px]">
          <iframe
            title="Clinic Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3304.084577374316!2d-118.400356!3d34.073620!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA0JzI1LjAiTiAxMTjCsDI0JzAxLjMiVw!5e0!3m2!1sen!2sus!4v1620000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </SectionWrapper>
  )
}
