'use client'
import SectionWrapper from '@/components/shared/SectionWrapper'
import { motion } from 'framer-motion'

const stats = [
  { value: '25+', label: 'Years of Excellence' },
  { value: '15k+', label: 'Smiles Transformed' },
  { value: '98%', label: 'Patient Satisfaction' },
  { value: '5.0', label: 'Google Rating' },
]

export default function TrustIndicators() {
  return (
    <SectionWrapper className="bg-white/60 backdrop-blur-sm -mt-10 relative z-10 rounded-2xl shadow-elegant border border-white/50">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="py-4">
            <div className="text-3xl md:text-4xl font-display font-bold text-brand-primary">{stat.value}</div>
            <div className="text-brand-muted text-sm mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
