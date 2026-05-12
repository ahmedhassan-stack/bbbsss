'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { bookingSchema, type BookingFormData } from '@/lib/schema'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useState } from 'react'
import { Loader2, CheckCircle } from 'lucide-react'

const servicesList = [
  { value: 'cosmetic', label: 'Cosmetic Dentistry' },
  { value: 'restorative', label: 'Restorative Care' },
  { value: 'preventive', label: 'Preventive Care' },
  { value: 'invisalign', label: 'Invisalign' },
  { value: 'other', label: 'Other' },
]

interface BookingFormProps {
  submitLabel?: string
}

export default function BookingForm({ submitLabel = 'Book Appointment' }: BookingFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'rateLimit'>('idle')
  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { name: '', phone: '', email: '', service: '', preferredDate: '', preferredTime: '', notes: '', honeypot: '' },
  })

  async function onSubmit(data: BookingFormData) {
    setStatus('loading')
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.status === 429) { setStatus('rateLimit'); return }
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center py-12 flex flex-col items-center gap-4">
        <CheckCircle className="w-16 h-16 text-brand-accent" />
        <h3 className="text-2xl font-display font-bold text-brand-primary">Thank You!</h3>
        <p className="text-brand-muted">We&apos;ve received your request and will confirm shortly.</p>
      </div>
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
        <div className="hidden" aria-hidden="true">
          <input {...form.register('honeypot')} tabIndex={-1} autoComplete="off" aria-hidden="true" />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name *</FormLabel>
              <FormControl><Input placeholder="Jane Doe" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="phone" render={({ field }) => (
            <FormItem>
              <FormLabel>Phone *</FormLabel>
              <FormControl><Input type="tel" placeholder="+1 (555) 000-0000" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </div>
        <FormField control={form.control} name="email" render={({ field }) => (
          <FormItem>
            <FormLabel>Email *</FormLabel>
            <FormControl><Input type="email" placeholder="jane@example.com" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="service" render={({ field }) => (
          <FormItem>
            <FormLabel>Service Interest *</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger><SelectValue placeholder="Select a service" /></SelectTrigger>
              </FormControl>
              <SelectContent>
                {servicesList.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )} />
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField control={form.control} name="preferredDate" render={({ field }) => (
            <FormItem>
              <FormLabel>Preferred Date</FormLabel>
              <FormControl><Input type="date" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="preferredTime" render={({ field }) => (
            <FormItem>
              <FormLabel>Preferred Time</FormLabel>
              <FormControl><Input type="time" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </div>
        <FormField control={form.control} name="notes" render={({ field }) => (
          <FormItem>
            <FormLabel>Additional Notes</FormLabel>
            <FormControl><Textarea rows={3} placeholder="Any specific concerns..." {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <Button type="submit" className="w-full" disabled={status === 'loading'}>
          {status === 'loading' && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
          {submitLabel}
        </Button>
        {status === 'error' && <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>}
        {status === 'rateLimit' && <p className="text-amber-500 text-sm">Too many requests. Please wait a minute and try again.</p>}
      </form>
    </Form>
  )
}
