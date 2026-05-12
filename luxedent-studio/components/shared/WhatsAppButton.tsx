'use client'
import { motion, useReducedMotion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const reduced = useReducedMotion()
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '15551234567'
  const message = encodeURIComponent("Hello, I'd like to schedule an appointment.")
  return (
    <motion.a href={`https://wa.me/${phone}?text=${message}`} target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:bg-green-600 transition-colors"
      aria-label="Chat on WhatsApp"
      animate={reduced ? {} : { y: [0, -4, 0] }}
      transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
      whileTap={{ scale: 0.95 }}>
      <MessageCircle className="w-7 h-7" />
    </motion.a>
  )
}
