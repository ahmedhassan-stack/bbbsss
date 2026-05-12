'use client'
import { LazyMotion, domAnimation } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'
import { MenuProvider } from './MobileMenuContext'
import WhatsAppButton from './WhatsAppButton'
import MobileMenu from './MobileMenu'

export function RootLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <MenuProvider>
      <LazyMotion features={domAnimation}>
        <Header />
        <MobileMenu />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </LazyMotion>
    </MenuProvider>
  )
}
