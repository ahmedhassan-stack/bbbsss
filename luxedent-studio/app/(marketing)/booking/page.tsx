import SectionWrapper from '@/components/shared/SectionWrapper'
import BookingForm from '@/components/forms/BookingForm'
import { generateMetadataObject } from '@/lib/metadata'
import { Calendar, Clock, Phone } from 'lucide-react'

export const metadata = generateMetadataObject({
  title: 'Book an Appointment — LuxeDent Studio',
  description: 'Schedule your dental appointment online. We offer flexible booking for all our services.',
  path: '/booking',
})

export default function BookingPage() {
  return (
    <SectionWrapper className="pt-24 md:pt-32">
      <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <h1 className="text-4xl font-display font-bold text-brand-primary mb-4">Book Your Visit</h1>
          <p className="text-brand-muted mb-8">Fill out the form and we&apos;ll confirm your appointment within 24 hours.</p>
          <div className="space-y-4">
            {[
              { icon: Calendar, label: 'Mon–Thu', value: '8:00 AM – 6:00 PM' },
              { icon: Clock, label: 'Friday', value: '8:00 AM – 2:00 PM' },
              { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-softTeal rounded-full flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <p className="text-xs text-brand-muted">{item.label}</p>
                  <p className="font-medium text-brand-text">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-soft p-8">
          <BookingForm />
        </div>
      </div>
    </SectionWrapper>
  )
}
