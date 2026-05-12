'use client'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-brand-primary to-slate-800">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <motion.div className="absolute w-96 h-96 bg-brand-secondary rounded-full blur-3xl -top-20 -right-20"
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="absolute w-64 h-64 bg-brand-accent rounded-full blur-3xl -bottom-10 left-10"
          animate={{ scale: [1, 1.2, 1], x: [0, 10, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 text-brand-accent text-sm font-medium tracking-wide bg-brand-accent/10 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4" /> Where Luxury Meets Dentistry
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
              Experience <span className="text-brand-accent">Dental Care</span> That Feels Exceptional
            </h1>
            <p className="text-slate-300 text-lg md:text-xl max-w-xl mb-8">
              World‑class cosmetic & restorative dentistry in an atmosphere of calm, crafted for your confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-brand-accent text-brand-primary hover:bg-brand-accent/90 font-semibold group" asChild>
                <Link href="/booking">Book Your Visit <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" /></Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10" asChild>
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
