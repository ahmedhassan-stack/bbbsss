'use client'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ComponentPropsWithoutRef } from 'react'

interface SectionWrapperProps extends ComponentPropsWithoutRef<'section'> {
  id?: string; className?: string; children: React.ReactNode; delay?: number
}

export default function SectionWrapper({ id, className, children, delay = 0 }: SectionWrapperProps) {
  const prefersReduced = useReducedMotion()
  return (
    <motion.section id={id} className={cn('py-16 md:py-24', className)}
      initial={prefersReduced ? {} : { opacity: 0, y: 30 }}
      whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-10%' }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">{children}</div>
    </motion.section>
  )
}
