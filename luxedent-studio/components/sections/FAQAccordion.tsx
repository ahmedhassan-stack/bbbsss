'use client'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FAQItem { q: string; a: string }

export default function FAQAccordion({ faqs }: { faqs: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="max-w-3xl mx-auto divide-y divide-slate-200">
      {faqs.map((faq, i) => (
        <div key={i} className="py-4">
          <button onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex justify-between items-center text-left gap-4 group"
            aria-expanded={open === i}>
            <span className="font-medium text-brand-primary group-hover:text-brand-accent transition-colors">{faq.q}</span>
            <ChevronDown className={cn('w-5 h-5 text-brand-muted shrink-0 transition-transform duration-300', open === i && 'rotate-180 text-brand-accent')} />
          </button>
          <div className={cn('overflow-hidden transition-all duration-300', open === i ? 'max-h-96 mt-3' : 'max-h-0')}>
            <p className="text-brand-muted leading-relaxed">{faq.a}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
