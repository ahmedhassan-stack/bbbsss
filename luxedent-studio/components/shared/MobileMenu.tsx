'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useMenu } from './MobileMenuContext'
import { Button } from '@/components/ui/button'

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
]

export default function MobileMenu() {
  const { isOpen, close } = useMenu()
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
          className="fixed inset-x-0 top-16 z-40 bg-white border-b border-slate-200 shadow-lg md:hidden">
          <nav className="flex flex-col p-6 gap-4">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} onClick={close} className="text-lg font-medium text-brand-text hover:text-brand-accent transition-colors">{link.label}</Link>
            ))}
            <Button className="mt-4" asChild><Link href="/booking" onClick={close}>Book Appointment</Link></Button>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
