import { NextRequest, NextResponse } from 'next/server'
import { bookingSchema } from '@/lib/schema'
import { sendBookingEmails } from '@/lib/email'

const requestLog = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const prev = (requestLog.get(ip) ?? []).filter((t: number) => now - t < 60_000)
  if (prev.length >= 5) return true
  requestLog.set(ip, [...prev, now])
  return false
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') ?? 'demo'

  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  let body: unknown
  try { body = await req.json() }
  catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }

  const result = bookingSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json({ error: 'Validation failed', details: result.error.flatten() }, { status: 422 })
  }

  if (result.data.honeypot) {
    return NextResponse.json({ success: true })
  }

  try {
    await sendBookingEmails(result.data)
  } catch (err) {
    console.error('[Demo] Email skipped:', err)
  }

  return NextResponse.json({ success: true })
}
