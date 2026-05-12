import { z } from 'zod'

export const bookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(6, 'Valid phone number is required'),
  email: z.string().email('Valid email is required'),
  service: z.string().min(1, 'Please select a service'),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  notes: z.string().max(500).optional(),
  honeypot: z.string().max(0).optional().default(''),
})

export type BookingFormData = z.infer<typeof bookingSchema>
