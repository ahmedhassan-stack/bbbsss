import { Resend } from 'resend'
import nodemailer from 'nodemailer'
import { BookingFormData } from './schema'

const resend = new Resend(process.env.RESEND_API_KEY)

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function buildHtml(data: BookingFormData): string {
  return `
  <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;">
    <h2 style="color:#0F172A;margin-bottom:16px;">📅 New Booking Request</h2>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <tr><td style="padding:10px 8px;color:#64748b;width:120px;">Name</td><td style="padding:10px 8px;font-weight:600;">${escapeHtml(data.name)}</td></tr>
      <tr style="background:#f8fafc;"><td style="padding:10px 8px;color:#64748b;">Phone</td><td style="padding:10px 8px;font-weight:600;">${escapeHtml(data.phone)}</td></tr>
      <tr><td style="padding:10px 8px;color:#64748b;">Email</td><td style="padding:10px 8px;">${escapeHtml(data.email)}</td></tr>
      <tr style="background:#f8fafc;"><td style="padding:10px 8px;color:#64748b;">Service</td><td style="padding:10px 8px;">${escapeHtml(data.service)}</td></tr>
      <tr><td style="padding:10px 8px;color:#64748b;">Date</td><td style="padding:10px 8px;">${escapeHtml(data.preferredDate ?? 'Not specified')}</td></tr>
      <tr style="background:#f8fafc;"><td style="padding:10px 8px;color:#64748b;">Time</td><td style="padding:10px 8px;">${escapeHtml(data.preferredTime ?? 'Not specified')}</td></tr>
      <tr><td style="padding:10px 8px;color:#64748b;">Notes</td><td style="padding:10px 8px;">${escapeHtml(data.notes ?? 'None')}</td></tr>
    </table>
  </div>`
}

export async function sendBookingEmails(data: BookingFormData) {
  const clinicEmail = process.env.CLINIC_EMAIL
  const fromEmail = process.env.FROM_EMAIL || 'hello@luxedent.studio'
  const html = buildHtml(data)

  try {
    await resend.emails.send({ from: `LuxeDent <${fromEmail}>`, to: [clinicEmail!], subject: 'New Booking Request', html })
    await resend.emails.send({
      from: `LuxeDent <${fromEmail}>`,
      to: [data.email],
      subject: 'Booking Received — LuxeDent Studio',
      html: `<p>Dear ${escapeHtml(data.name)},</p><p>Thank you for your booking request. We will confirm your appointment shortly.</p><p>Warm regards,<br>LuxeDent Studio</p>`,
    })
    return
  } catch (err) {
    console.warn('[Email] Resend failed, trying Nodemailer:', err)
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  })
  await transporter.sendMail({ from: fromEmail, to: clinicEmail, subject: 'New Booking Request (Fallback)', html })
}
