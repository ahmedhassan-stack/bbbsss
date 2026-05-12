'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMenu } from './MobileMenuContext'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const { isOpen, toggle } = useMenu()
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16">
        <Link href="/" className="font-display text-2xl font-bold text-brand-primary">LuxeDent</Link>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href}
              className={cn('text-sm font-medium transition-colors',
                pathname.startsWith(link.href) ? 'text-brand-accent' : 'text-brand-text hover:text-brand-accent'
              )}>
              {link.label}
            </Link>
          ))}
          <Button size="sm" asChild><Link href="/booking">Book Now</Link></Button>
        </nav>
        <button className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
          onClick={toggle} aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
    </header>
  )
}
