import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-8xl font-display font-bold text-brand-accent mb-4">404</p>
      <h1 className="text-3xl font-display font-bold text-brand-primary mb-3">Page Not Found</h1>
      <p className="text-brand-muted mb-8 max-w-md">The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on track.</p>
      <Button asChild><Link href="/">Back to Home</Link></Button>
    </div>
  )
}
